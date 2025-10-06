export interface DataSource {
  id: string;
  name: string;
  icon: React.ReactNode;
  exportHelp: string;
  entities: Entity[];
}

export interface Entity {
  id: string;
  name: string;
  expectedHeaders: string[];
}

export enum ImportMode {
  UPLOAD = 'UPLOAD',
  DRIVE = 'DRIVE'
}

export interface FileWithValidation {
    file: File;
    status: 'pending' | 'validating' | 'valid' | 'error';
    errors?: string[];
}

export interface EntityFileState {
    [entityId: string]: FileWithValidation[];
}


export interface MigrationState {
    step: number;
    dataSource: DataSource | null;
    importMode: ImportMode;
    selectedEntities: { [key: string]: boolean };
    files: EntityFileState;
}

export type MigrationAction =
  | { type: 'SET_STEP'; payload: number }
  | { type: 'SET_DATA_SOURCE'; payload: DataSource | null }
  | { type: 'SET_IMPORT_MODE'; payload: ImportMode }
  | { type: 'TOGGLE_ENTITY'; payload: string }
  | { type: 'ADD_FILES'; payload: { entityId: string; files: File[] } }
  | { type: 'REMOVE_FILE'; payload: { entityId: string; fileName: string } }
  | { type: 'RESET' };

export interface Job {
    id: string;
    source: string;
    entities: string;
    status: 'Success' | 'Warning' | 'Error' | 'Running';
    rows: number;
    errors?: number;
    time: string;
}

export interface Mapping {
    id: string;
    name: string;
    source: string;
    module: string;
    version: string;
    updated: string;
}

export interface TriageError {
    row: number;
    field: string;
    issue: string;
    fixSuggestion: string;
}

export interface ReconciliationData {
    entity: string;
    sourceCount: number;
    targetCount: number;
    status: 'ok' | 'pending';
    details: string;
}
