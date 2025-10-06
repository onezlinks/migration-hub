import React from 'react';
import { useMigrationState, useMigrationDispatch } from '../../context/MigrationContext';
import { ImportMode } from '../../types';
import Card from '../Card';
import Button from '../Button';

const Step2ImportMode: React.FC = () => {
  const { importMode } = useMigrationState();
  const dispatch = useMigrationDispatch();

  const handleSetImportMode = (mode: ImportMode) => {
    dispatch({ type: 'SET_IMPORT_MODE', payload: mode });
  };
  
  const handleNext = () => dispatch({ type: 'SET_STEP', payload: 3 });
  const handleBack = () => dispatch({ type: 'SET_STEP', payload: 1 });


  return (
    <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold mb-2">Step 2: Select Import Mode</h2>
        <p className="text-text-muted mb-6">Choose how you want to provide your data files.</p>

        <div className="space-y-4">
            <Card 
                onClick={() => handleSetImportMode(ImportMode.UPLOAD)}
                className={`p-6 cursor-pointer transition-all duration-200 ${importMode === ImportMode.UPLOAD ? 'bg-brand-primary/20 border-brand-primary ring-2 ring-brand-primary' : 'hover:border-brand-primary/50'}`}
            >
                <label className="flex items-center cursor-pointer">
                    <input type="radio" name="import-mode" className="hidden" checked={importMode === ImportMode.UPLOAD} readOnly />
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-4 ${importMode === ImportMode.UPLOAD ? 'border-brand-primary bg-brand-primary' : 'border-text-muted'}`}>
                        {importMode === ImportMode.UPLOAD && <div className="w-2 h-2 rounded-full bg-white"></div>}
                    </div>
                    <div>
                        <span className="font-semibold text-text-primary">Web Upload (CSV/XLSX)</span>
                        <p className="text-text-muted text-sm">Directly upload files from your computer. We accept .csv, .xlsx. Max 50 MB per file.</p>
                    </div>
                </label>
            </Card>
            <Card 
                onClick={() => handleSetImportMode(ImportMode.DRIVE)}
                className={`p-6 cursor-pointer transition-all duration-200 ${importMode === ImportMode.DRIVE ? 'bg-brand-primary/20 border-brand-primary ring-2 ring-brand-primary' : 'hover:border-brand-primary/50'}`}
            >
                <label className="flex items-center cursor-pointer">
                     <input type="radio" name="import-mode" className="hidden" checked={importMode === ImportMode.DRIVE} readOnly />
                     <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-4 ${importMode === ImportMode.DRIVE ? 'border-brand-primary bg-brand-primary' : 'border-text-muted'}`}>
                        {importMode === ImportMode.DRIVE && <div className="w-2 h-2 rounded-full bg-white"></div>}
                    </div>
                    <div>
                        <span className="font-semibold text-text-primary">Google Drive Link</span>
                        <p className="text-text-muted text-sm">Paste a sharing link. We’ll export Google Sheets to CSV/XLSX automatically.</p>
                    </div>
                </label>
            </Card>
        </div>
        
        <div className="flex justify-between mt-8">
            <Button onClick={handleBack} variant="secondary">
                Back
            </Button>
            <Button onClick={handleNext}>
                Next
            </Button>
        </div>
    </div>
  );
};

export default Step2ImportMode;
