/*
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

import { css, styled } from '@superset-ui/core';

export default styled.div`
  ${({ theme }) => css`
    table {
      width: 100%;
      min-width: auto;
      max-width: none;
      margin: 0;
    }

    th,
    td {
      min-width: 4.3em;
    }

    thead > tr > th {
      padding-right: 0;
      position: relative;
      background: ${theme.colors.grayscale.light5};
      text-align: left;
    }
    th svg {
      color: ${theme.colors.grayscale.light2};
      margin: ${theme.gridUnit / 2}px;
    }
    th.is-sorted svg {
      color: ${theme.colors.grayscale.base};
    }
    .table > tbody > tr:first-of-type > td,
    .table > tbody > tr:first-of-type > th {
      border-top: 0;
    }

    .table > tbody tr td {
      font-feature-settings: 'tnum' 1;
    }

    .dt-controls {
      padding-bottom: 0.65em;
    }
    .dt-metric {
      text-align: right;
    }
    .dt-totals {
      font-weight: ${theme.typography.weights.bold};
    }
    .dt-is-null {
      color: ${theme.colors.grayscale.light1};
    }
    td.dt-is-filter {
      cursor: pointer;
    }
    td.dt-is-filter:hover {
      background-color: ${theme.colors.secondary.light4};
    }
    td.dt-is-active-filter,
    td.dt-is-active-filter:hover {
      background-color: ${theme.colors.secondary.light3};
    }

    .dt-global-filter {
      float: right;
    }

    .dt-truncate-cell {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dt-truncate-cell:hover {
      overflow: visible;
      white-space: normal;
      height: auto;
    }

    .dt-pagination {
      text-align: right;
      /* use padding instead of margin so clientHeight can capture it */
      padding-top: 0.5em;
      animation: fadeIn 0.3s ease-in-out;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    /* Modern pagination styling to match the design */
    .dt-pagination .pagination.pagination-sm {
      margin: 0 !important;
      display: flex !important;
      justify-content: center !important;
      align-items: center !important;
      flex-wrap: wrap !important;
      padding: 0 !important;
      gap: 6px !important;
    }

    /* Fix pagination button styling with higher specificity */
    .dt-pagination .pagination.pagination-sm > li {
      display: inline-block !important;
      margin: 0 !important;
      float: none !important;
    }

    .dt-pagination .pagination.pagination-sm > li > a,
    .dt-pagination .pagination.pagination-sm > li > span {
      display: inline-block !important;
      padding: 8px 12px !important;
      margin: 0 !important;
      line-height: 1.4 !important;
      color: #374151 !important;
      text-decoration: none !important;
      background-color: #ffffff !important;
      border: 1px solid #e5e7eb !important;
      border-radius: 6px !important;
      min-width: 36px !important;
      text-align: center !important;
      transition: all 0.15s ease-in-out !important;
      position: relative !important;
      float: none !important;
      box-shadow: none !important;
      font-weight: 500 !important;
      font-size: 14px !important;
    }

    .dt-pagination .pagination.pagination-sm > li > a:hover,
    .dt-pagination .pagination.pagination-sm > li > a:focus {
      color: #1f2937 !important;
      background-color: #f9fafb !important;
      border-color: #d1d5db !important;
      text-decoration: none !important;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05) !important;
    }

    .dt-pagination .pagination.pagination-sm > li.active > a,
    .dt-pagination .pagination.pagination-sm > li.active > span {
      color: #ffffff !important;
      background-color: #06b6d4 !important;
      border-color: #06b6d4 !important;
      cursor: default !important;
      box-shadow: none !important;
      font-weight: 500 !important;
    }

    .dt-pagination .pagination.pagination-sm > li.active > a:hover,
    .dt-pagination .pagination.pagination-sm > li.active > a:focus {
      color: #ffffff !important;
      background-color: #0891b2 !important;
      border-color: #0891b2 !important;
    }

    .dt-pagination .pagination.pagination-sm > li.disabled > a,
    .dt-pagination .pagination.pagination-sm > li.disabled > span {
      color: #9ca3af !important;
      background-color: #ffffff !important;
      border-color: #e5e7eb !important;
      cursor: not-allowed !important;
    }

    .dt-pagination .pagination.pagination-sm > li > span.dt-pagination-ellipsis:focus,
    .dt-pagination .pagination.pagination-sm > li > span.dt-pagination-ellipsis:hover {
      background: #f9fafb !important;
      border-color: #d1d5db !important;
    }

    /* Style for navigation arrows (previous/next buttons) */
    .dt-pagination .pagination.pagination-sm > li:first-child > a,
    .dt-pagination .pagination.pagination-sm > li:last-child > a {
      color: #374151 !important;
      background-color: #ffffff !important;
      border: 1px solid #e5e7eb !important;
      border-radius: 6px !important;
      padding: 8px 12px !important;
      font-weight: 500 !important;
      font-size: 14px !important;
    }

    .dt-pagination .pagination.pagination-sm > li:first-child > a:hover,
    .dt-pagination .pagination.pagination-sm > li:first-child > a:focus,
    .dt-pagination .pagination.pagination-sm > li:last-child > a:hover,
    .dt-pagination .pagination.pagination-sm > li:last-child > a:focus {
      color: #1f2937 !important;
      background-color: #f9fafb !important;
      border-color: #d1d5db !important;
      text-decoration: none !important;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05) !important;
    }

    .dt-pagination .pagination.pagination-sm > li:first-child.disabled > a,
    .dt-pagination .pagination.pagination-sm > li:last-child.disabled > a {
      color: #9ca3af !important;
      background-color: #ffffff !important;
      border-color: #e5e7eb !important;
      cursor: not-allowed !important;
    }

    /* Responsive design for smaller screens */
    @media (max-width: 768px) {
      .dt-pagination .pagination.pagination-sm {
        justify-content: center !important;
        flex-wrap: wrap !important;
        gap: 4px !important;
      }
      
      .dt-pagination .pagination.pagination-sm > li {
        margin: 0 !important;
      }
      
      .dt-pagination .pagination.pagination-sm > li > a,
      .dt-pagination .pagination.pagination-sm > li > span {
        padding: 6px 10px !important;
        min-width: 32px !important;
        font-size: 13px !important;
      }
      
      .dt-pagination .pagination.pagination-sm > li:first-child > a,
      .dt-pagination .pagination.pagination-sm > li:last-child > a {
        padding: 6px 10px !important;
        font-size: 13px !important;
      }
    }

    /* Ensure proper spacing and alignment */
    .dt-pagination .pagination.pagination-sm > li:first-child > a,
    .dt-pagination .pagination.pagination-sm > li:first-child > span {
      margin-left: 0 !important;
    }

    .dt-pagination .pagination.pagination-sm > li:last-child > a,
    .dt-pagination .pagination.pagination-sm > li:last-child > span {
      margin-right: 0 !important;
    }

    .dt-no-results {
      text-align: center;
      padding: 1em 0.6em;
    }

    .right-border-only {
      border-right: 2px solid ${theme.colors.grayscale.light2};
    }
    table .right-border-only:last-child {
      border-right: none;
    }
  `}
`;
