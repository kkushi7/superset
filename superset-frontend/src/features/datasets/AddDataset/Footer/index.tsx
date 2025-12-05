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
import { useHistory } from 'react-router-dom';
import Button from 'src/components/Button';
import { DropdownButton } from 'src/components/DropdownButton';
import { Menu } from 'src/components/Menu';
import { t, css } from '@superset-ui/core';
import { useSingleViewResource } from 'src/views/CRUD/hooks';
import { logEvent } from 'src/logger/actions';
import withToasts from 'src/components/MessageToasts/withToasts';
import {
  LOG_ACTIONS_DATASET_CREATION_EMPTY_CANCELLATION,
  LOG_ACTIONS_DATASET_CREATION_DATABASE_CANCELLATION,
  LOG_ACTIONS_DATASET_CREATION_SCHEMA_CANCELLATION,
  LOG_ACTIONS_DATASET_CREATION_TABLE_CANCELLATION,
  LOG_ACTIONS_DATASET_CREATION_SUCCESS,
} from 'src/logger/LogUtils';
import { DatasetObject } from '../types';

interface FooterProps {
  url: string;
  addDangerToast: () => void;
  datasetObject?: Partial<DatasetObject> | null;
  onDatasetAdd?: (dataset: DatasetObject) => void;
  hasColumns?: boolean;
  datasets?: (string | null | undefined)[] | undefined;
}

const INPUT_FIELDS = ['db', 'schema', 'table_name'];
const LOG_ACTIONS = [
  LOG_ACTIONS_DATASET_CREATION_EMPTY_CANCELLATION,
  LOG_ACTIONS_DATASET_CREATION_DATABASE_CANCELLATION,
  LOG_ACTIONS_DATASET_CREATION_SCHEMA_CANCELLATION,
  LOG_ACTIONS_DATASET_CREATION_TABLE_CANCELLATION,
];

function Footer({
  datasetObject,
  addDangerToast,
  hasColumns = false,
  datasets,
}: FooterProps) {
  const history = useHistory();
  const { createResource } = useSingleViewResource<Partial<DatasetObject>>(
    'dataset',
    t('dataset'),
    addDangerToast,
  );

  const createLogAction = (dataset: Partial<DatasetObject>) => {
    let totalCount = 0;
    const value = Object.keys(dataset).reduce((total, key) => {
      if (INPUT_FIELDS.includes(key) && dataset[key as keyof DatasetObject]) {
        totalCount += 1;
      }
      return totalCount;
    }, 0);

    return LOG_ACTIONS[value];
  };

  const cancelButtonOnClick = () => {
    if (!datasetObject) {
      logEvent(LOG_ACTIONS_DATASET_CREATION_EMPTY_CANCELLATION, {});
    } else {
      const logAction = createLogAction(datasetObject);
      logEvent(logAction, datasetObject);
    }
    history.goBack();
  };

  const tooltipText = t('Select a database table.');

  const createDataset = () => {
    if (!datasetObject) {
      return Promise.resolve(null);
    }
    const data = {
      database: datasetObject.db?.id,
      catalog: datasetObject.catalog,
      schema: datasetObject.schema,
      table_name: datasetObject.table_name,
    };
    return createResource(data);
  };

  const onSaveAndCreateChart = () => {
    createDataset().then(response => {
      if (!response) {
        return;
      }
      if (typeof response === 'number' && datasetObject) {
        logEvent(LOG_ACTIONS_DATASET_CREATION_SUCCESS, datasetObject);
        // When a dataset is created the response we get is its ID number
        history.push(`/chart/add/?dataset=${datasetObject.table_name}`);
      }
    });
  };

  const onSaveAndReturnToList = () => {
    createDataset().then(response => {
      if (!response) {
        return;
      }
      if (typeof response === 'number' && datasetObject) {
        logEvent(LOG_ACTIONS_DATASET_CREATION_SUCCESS, datasetObject);
        // Navigate to dataset list page
        history.push('/tablemodelview/list/');
      }
    });
  };

  const CREATE_DATASET_TEXT = t('Create dataset and create chart');
  const CREATE_DATASET_ONLY_TEXT = t('Create dataset only');
  const disabledCheck =
    !datasetObject?.table_name ||
    !hasColumns ||
    datasets?.includes(datasetObject?.table_name);

  const dropdownMenu = (
    <Menu>
      <Menu.Item onClick={onSaveAndReturnToList}>
        {CREATE_DATASET_ONLY_TEXT}
      </Menu.Item>
    </Menu>
  );

  return (
    <>
      <Button onClick={cancelButtonOnClick} placement="top">
        {t('Cancel')}
      </Button>
      <div
        css={css`
          /* Target the dropdown trigger button (second button in the group) */
          .antd5-btn-group > .antd5-btn:last-child:not(:first-child) {
            /* Hide all existing icons */
            .anticon {
              display: none !important;
            }
            /* Add down arrow using CSS */
            &::after {
              content: '▼';
              display: inline-block;
              font-size: 10px;
              margin-left: 4px;
              vertical-align: middle;
            }
          }
        `}
      >
        <DropdownButton
          type="primary"
          disabled={disabledCheck}
          tooltip={!datasetObject?.table_name ? tooltipText : undefined}
          tooltipPlacement="top"
          onClick={onSaveAndCreateChart}
          dropdownRender={() => dropdownMenu}
        >
          {CREATE_DATASET_TEXT}
        </DropdownButton>
      </div>
    </>
  );
}

export default withToasts(Footer);
