import React from 'react';
import { DataSource, Entity, Job, Mapping, TriageError, ReconciliationData } from '../types';

// Icons
import { DatabaseIcon, UploadCloudIcon, FileTextIcon, ListTodoIcon, AlertTriangleIcon, CheckCircleIcon, GitBranchIcon, SettingsIcon, HelpCircleIcon } from '../components/icons/Icons';


const pipedriveEntities: Entity[] = [
    { id: 'organizations', name: 'Organizations', expectedHeaders: ['name', 'owner_id', 'address', 'label'] },
    { id: 'persons', name: 'Persons', expectedHeaders: ['first_name', 'last_name', 'email', 'phone', 'org_id'] },
    { id: 'deals', name: 'Deals', expectedHeaders: ['title', 'value', 'currency', 'person_id', 'org_id'] },
    { id: 'activities', name: 'Activities', expectedHeaders: ['subject', 'type', 'due_date', 'deal_id'] },
    { id: 'notes', name: 'Notes', expectedHeaders: ['content', 'deal_id', 'person_id', 'org_id'] },
];

const salesforceEntities: Entity[] = [
    { id: 'accounts', name: 'Accounts', expectedHeaders: ['Name', 'BillingStreet', 'BillingCity', 'Phone'] },
    { id: 'contacts', name: 'Contacts', expectedHeaders: ['FirstName', 'LastName', 'Email', 'AccountId'] },
    { id: 'opportunities', name: 'Opportunities', expectedHeaders: ['Name', 'Amount', 'CloseDate', 'StageName'] },
    { id: 'leads', name: 'Leads', expectedHeaders: ['FirstName', 'LastName', 'Company', 'Email', 'Status'] },
];


export const DATA_SOURCES: DataSource[] = [
    { id: 'pipedrive', name: 'Pipedrive', icon: <DatabaseIcon />, exportHelp: 'Tools & Apps → Export Data → Excel/CSV', entities: pipedriveEntities },
    { id: 'zoho', name: 'Zoho CRM', icon: <DatabaseIcon />, exportHelp: 'Setup → Data Administration → Export', entities: salesforceEntities },
    { id: 'hubspot', name: 'HubSpot', icon: <DatabaseIcon />, exportHelp: 'Contacts → Actions → Export', entities: salesforceEntities },
    { id: 'salesforce', name: 'Salesforce', icon: <DatabaseIcon />, exportHelp: 'Setup → Data → Data Export', entities: salesforceEntities },
    { id: 'copper', name: 'Copper', icon: <DatabaseIcon />, exportHelp: 'Settings → Export Data', entities: salesforceEntities },
    { id: 'freshsales', name: 'Freshsales', icon: <DatabaseIcon />, exportHelp: 'Admin Settings → Data Export', entities: salesforceEntities },
    { id: 'others', name: 'Others (CSV/XLSX)', icon: <FileTextIcon />, exportHelp: 'Provide any CSV/XLSX file with a header row.', entities: [{ id: 'generic', name: 'Generic Data', expectedHeaders: ['column_A', 'column_B', 'column_C'] }] },
];

export const NAVIGATION_LINKS = [
    { name: 'Dashboard', path: '/dashboard', icon: <UploadCloudIcon /> },
    { name: 'New Migration', path: '/new-migration', icon: <FileTextIcon /> },
    { name: 'Mappings', path: '/mappings', icon: <GitBranchIcon /> },
    { name: 'Jobs & Runs', path: '/jobs', icon: <ListTodoIcon /> },
    { name: 'Errors & Fixes', path: '/errors', icon: <AlertTriangleIcon /> },
    { name: 'Reconciliation', path: '/reconciliation', icon: <CheckCircleIcon /> },
];

export const BOTTOM_NAVIGATION_LINKS = [
    { name: 'Sources & Help', path: '/sources-help', icon: <HelpCircleIcon /> },
    { name: 'Settings', path: '/settings', icon: <SettingsIcon /> },
];

export const MOCK_JOBS: Job[] = [
    { id: '#1299', source: 'Pipedrive', entities: 'Persons+Orgs', status: 'Success', rows: 13542, errors: 49, time: '09:12' },
    { id: '#1298', source: 'Zoho', entities: 'Deals', status: 'Warning', rows: 2114, errors: 16, time: '08:44' },
    { id: '#1297', source: 'HubSpot', entities: 'Contacts', status: 'Error', rows: 5400, errors: 231, time: '07:51' },
    { id: '#1296', source: 'Salesforce', entities: 'Accounts+Opps', status: 'Running', rows: 25000, errors: 0, time: '07:30' },
    { id: '#1295', source: 'Pipedrive', entities: 'Activities', status: 'Success', rows: 893, errors: 2, time: 'Yesterday' },
];

export const MOCK_MAPPINGS: Mapping[] = [
    { id: '1', name: 'Pipedrive-std', source: 'Pipedrive', module: 'Persons', version: 'v2', updated: '2025-10-01' },
    { id: '2', name: 'Zoho-basic', source: 'Zoho CRM', module: 'Deals', version: 'v1', updated: '2025-09-22' },
    { id: '3', name: 'Generic-csv', source: 'Generic', module: 'Orgs', version: 'v3', updated: '2025-09-18' },
    { id: '4', name: 'HubSpot-advanced', source: 'HubSpot', module: 'Contacts', version: 'v1.1', updated: '2025-09-15' },
];

export const MOCK_ERRORS: TriageError[] = [
    { row: 77, field: 'email', issue: 'Invalid email format (Not RFC/DNS)', fixSuggestion: 'Ensure email follows a standard format like name@domain.com.' },
    { row: 204, field: 'phone', issue: 'Phone number not in E.164 format', fixSuggestion: 'Add country code prefix, e.g., +66812345678.' },
    { row: 318, field: 'org_id', issue: 'Referenced organization does not exist', fixSuggestion: 'Ensure the organization ID matches an existing record or create the organization first.' },
    { row: 451, field: 'deal_value', issue: 'Non-numeric value for currency field', fixSuggestion: 'Remove any currency symbols or text from the value.' },
];

export const MOCK_RECONCILIATION: ReconciliationData[] = [
    { entity: 'Organizations', sourceCount: 5210, targetCount: 5210, status: 'ok', details: 'Perfect match' },
    { entity: 'Persons', sourceCount: 8302, targetCount: 8291, status: 'pending', details: '11 pending, 0 dupes' },
    { entity: 'Deals', sourceCount: 2114, targetCount: 2114, status: 'ok', details: 'Perfect match' },
];
