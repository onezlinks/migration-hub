import React, { createContext, useReducer, useContext, Dispatch } from 'react';
import { MigrationState, MigrationAction, ImportMode, DataSource } from '../types';

const initialState: MigrationState = {
  step: 1,
  dataSource: null,
  importMode: ImportMode.UPLOAD,
  selectedEntities: {},
  files: {},
};

function migrationReducer(state: MigrationState, action: MigrationAction): MigrationState {
  switch (action.type) {
    case 'SET_STEP':
      return { ...state, step: action.payload };
    case 'SET_DATA_SOURCE':
        const newSource = action.payload;
        const initialEntities = newSource?.entities.reduce((acc, entity) => {
            acc[entity.id] = true; // Default to selected
            return acc;
        }, {} as {[key: string]: boolean}) || {};
        return { ...initialState, dataSource: newSource, selectedEntities: initialEntities, step: 2 };
    case 'SET_IMPORT_MODE':
      return { ...state, importMode: action.payload };
    case 'TOGGLE_ENTITY':
      return {
        ...state,
        selectedEntities: {
          ...state.selectedEntities,
          [action.payload]: !state.selectedEntities[action.payload],
        },
      };
    case 'ADD_FILES': {
        const { entityId, files } = action.payload;
        const newFiles = files.map(file => ({ file, status: 'pending' as const }));
        return {
            ...state,
            files: {
                ...state.files,
                [entityId]: [...(state.files[entityId] || []), ...newFiles],
            },
        };
    }
    case 'REMOVE_FILE': {
        const { entityId, fileName } = action.payload;
        return {
            ...state,
            files: {
                ...state.files,
                [entityId]: state.files[entityId]?.filter(f => f.file.name !== fileName) || [],
            },
        };
    }
    case 'RESET':
        return initialState;
    default:
      return state;
  }
}

const MigrationStateContext = createContext<MigrationState | undefined>(undefined);
const MigrationDispatchContext = createContext<Dispatch<MigrationAction> | undefined>(undefined);

export const MigrationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(migrationReducer, initialState);

  return (
    <MigrationStateContext.Provider value={state}>
      <MigrationDispatchContext.Provider value={dispatch}>
        {children}
      </MigrationDispatchContext.Provider>
    </MigrationStateContext.Provider>
  );
};

export function useMigrationState() {
  const context = useContext(MigrationStateContext);
  if (context === undefined) {
    throw new Error('useMigrationState must be used within a MigrationProvider');
  }
  return context;
}

export function useMigrationDispatch() {
  const context = useContext(MigrationDispatchContext);
  if (context === undefined) {
    throw new Error('useMigrationDispatch must be used within a MigrationProvider');
  }
  return context;
}
