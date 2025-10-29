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
import { useEffect, useRef } from 'react';
import { t } from '@superset-ui/core';

type UseDocumentTitleOptions = {
  defaultTitle?: string;
  restoreOnUnmount?: boolean;
};

/**
 * Sets the document title and restores it on unmount if requested.
 */
export function useDocumentTitle(
  title: string | null | undefined,
  { defaultTitle = t('Superset'), restoreOnUnmount = true }: UseDocumentTitleOptions = {},
) {
  const defaultTitleRef = useRef<string>(defaultTitle);

  useEffect(() => {
    const nextTitle = title && title.trim().length > 0 ? title : defaultTitleRef.current;
    if (document.title !== nextTitle) {
      document.title = nextTitle;
    }
  }, [title]);

  useEffect(() => {
    return () => {
      if (restoreOnUnmount) {
        document.title = defaultTitleRef.current;
      }
    };
  }, [restoreOnUnmount]);
}

export default useDocumentTitle;


