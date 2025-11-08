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
import React from 'react';
import { t } from '@superset-ui/core';
import Modal from 'src/components/Modal';
import Button from 'src/components/Button';
import { css } from '@emotion/react';

export interface UnsavedChangesModalProps {
  show: boolean;
  onSave: () => void | Promise<void>;
  onDiscard: () => void;
  onCancel: () => void;
  title?: string;
  message?: string;
  saveButtonText?: string;
  discardButtonText?: string;
  cancelButtonText?: string;
  isSaving?: boolean;
}

const UnsavedChangesModal: React.FC<UnsavedChangesModalProps> = ({
  show,
  onSave,
  onDiscard,
  onCancel,
  title = t('Unsaved changes'),
  message = t(
    'You have unsaved changes. If you leave this page, your changes will be lost.',
  ),
  saveButtonText = t('Save'),
  discardButtonText = t('Discard'),
  cancelButtonText = t('Cancel'),
  isSaving = false,
}) => {
  const handleSave = async () => {
    await onSave();
  };

  const footer = (
    <div
      css={css`
        display: flex;
        justify-content: flex-end;
        gap: 8px;
      `}
    >
      <Button
        buttonSize="small"
        onClick={onCancel}
        placement="top"
        data-test="unsaved-changes-modal-cancel"
      >
        {cancelButtonText}
      </Button>
      <Button
        buttonSize="small"
        buttonStyle="default"
        onClick={onDiscard}
        placement="top"
        data-test="unsaved-changes-modal-discard"
      >
        {discardButtonText}
      </Button>
      <Button
        buttonSize="small"
        buttonStyle="primary"
        onClick={handleSave}
        loading={isSaving}
        disabled={isSaving}
        placement="top"
        data-test="unsaved-changes-modal-save"
      >
        {saveButtonText}
      </Button>
    </div>
  );

  return (
    <Modal
      show={show}
      onHide={onCancel}
      title={title}
      footer={footer}
      centered
      data-test="unsaved-changes-modal"
    >
      <div
        css={css`
          padding: 16px 0;
        `}
      >
        {message}
      </div>
    </Modal>
  );
};

export default UnsavedChangesModal;

