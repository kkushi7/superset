/**
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import { useState, useCallback, useRef, useEffect } from 'react';
import { Prompt, useHistory } from 'react-router-dom';
import UnsavedChangesModal from 'src/components/UnsavedChangesModal';

export interface UseUnsavedChangesWarningOptions {
  hasUnsavedChanges: boolean;
  onSave: () => void | Promise<void> | { shouldNavigate: boolean };
  onDiscard?: () => void;
  title?: string;
  message?: string;
  saveButtonText?: string;
  discardButtonText?: string;
  cancelButtonText?: string;
}

export interface UseUnsavedChangesWarningReturn {
  modal: JSX.Element | null;
  prompt: JSX.Element | null;
  isSaving: boolean;
}

/**
 * Hook to handle unsaved changes warning when navigating away
 * Uses React Router Prompt to intercept navigation and show a confirmation modal
 */
export function useUnsavedChangesWarning({
  hasUnsavedChanges,
  onSave,
  onDiscard,
  title,
  message,
  saveButtonText,
  discardButtonText,
  cancelButtonText,
}: UseUnsavedChangesWarningOptions): UseUnsavedChangesWarningReturn {
  const history = useHistory();
  const [showModal, setShowModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [nextLocation, setNextLocation] = useState<string | null>(null);
  const isNavigatingRef = useRef(false);

  const handleSave = useCallback(async () => {
    setIsSaving(true);
    try {
      const result = await onSave();
      // Check if save result indicates we should navigate
      const shouldNavigate = result && typeof result === 'object' && 'shouldNavigate' in result
        ? result.shouldNavigate
        : true; // Default to true for backward compatibility
      
      // After save, allow navigation if indicated
      if (shouldNavigate && nextLocation) {
        isNavigatingRef.current = true;
        setShowModal(false);
        setNextLocation(null);
        history.push(nextLocation);
      } else {
        // Close modal but don't navigate (e.g., when opening another modal)
        setShowModal(false);
        // Keep nextLocation in case user tries to navigate again
        // It will be cleared when they successfully save or discard
      }
    } catch (error) {
      // If save fails, keep modal open
      console.error('Save failed:', error);
    } finally {
      setIsSaving(false);
    }
  }, [onSave, nextLocation, history]);

  const handleDiscard = useCallback(() => {
    if (onDiscard) {
      onDiscard();
    }
    isNavigatingRef.current = true;
    setShowModal(false);
    if (nextLocation) {
      history.push(nextLocation);
      setNextLocation(null);
    }
  }, [onDiscard, nextLocation, history]);

  const handleCancel = useCallback(() => {
    setShowModal(false);
    setNextLocation(null);
  }, []);

  const handlePrompt = useCallback(
    (location: { pathname: string; search: string; hash: string }) => {
      // If we're already navigating (after save/discard), allow it
      if (isNavigatingRef.current) {
        isNavigatingRef.current = false;
        return true;
      }

      // If no unsaved changes, allow navigation
      if (!hasUnsavedChanges) {
        return true;
      }

      // Block navigation and show modal
      const targetPath = `${location.pathname}${location.search}${location.hash}`;
      setNextLocation(targetPath);
      setShowModal(true);
      return false;
    },
    [hasUnsavedChanges],
  );

  // Reset navigation flag when hasUnsavedChanges changes
  useEffect(() => {
    if (!hasUnsavedChanges) {
      isNavigatingRef.current = false;
    }
  }, [hasUnsavedChanges]);

  const modal = showModal ? (
    <UnsavedChangesModal
      show={showModal}
      onSave={handleSave}
      onDiscard={handleDiscard}
      onCancel={handleCancel}
      title={title}
      message={message}
      saveButtonText={saveButtonText}
      discardButtonText={discardButtonText}
      cancelButtonText={cancelButtonText}
      isSaving={isSaving}
    />
  ) : null;

  const prompt = hasUnsavedChanges ? (
    <Prompt when={hasUnsavedChanges} message={handlePrompt} />
  ) : null;

  return {
    modal,
    prompt,
    isSaving,
  };
}

