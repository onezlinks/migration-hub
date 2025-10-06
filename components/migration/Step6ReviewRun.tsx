import React from 'react';
import { useMigrationState, useMigrationDispatch } from '../../context/MigrationContext';
import Card from '../Card';
import Button from '../Button';
import { ImportMode } from '../../types';
import { useNavigate } from 'react-router-dom';


const Step6ReviewRun: React.FC = () => {
    const { dataSource, importMode, selectedEntities } = useMigrationState();
    const dispatch = useMigrationDispatch();
    const navigate = useNavigate();

    const handleBack = () => dispatch({ type: 'SET_STEP', payload: 5 });
    const handleStart = () => {
        // Here you would typically trigger the API call to start the migration
        alert('Starting import!');
        dispatch({ type: 'RESET' });
        navigate('/jobs');
    };
    
    const selectedEntityNames = dataSource 
        ? Object.keys(selectedEntities)
            .filter(id => selectedEntities[id])
            .map(id => dataSource.entities.find(e => e.id === id)?.name)
            .filter(Boolean)
            .join(', ')
        : 'None';

    return (
        <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-2">Step 6: Review & Run</h2>
            <p className="text-text-muted mb-6">Confirm your migration settings below. This is the final step before starting the import.</p>

            <Card className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    <div>
                        <h4 className="text-sm text-text-muted font-semibold">Source</h4>
                        <p className="text-lg">{dataSource?.name || 'Not selected'}</p>
                    </div>
                     <div>
                        <h4 className="text-sm text-text-muted font-semibold">Import Mode</h4>
                        <p className="text-lg">{importMode === ImportMode.UPLOAD ? 'Web Upload' : 'Google Drive Link'}</p>
                    </div>
                     <div>
                        <h4 className="text-sm text-text-muted font-semibold">Entities</h4>
                        <p className="text-lg">{selectedEntityNames}</p>
                    </div>
                     <div>
                        <h4 className="text-sm text-text-muted font-semibold">Mapping</h4>
                        <p className="text-lg">Pipedrive-std v2 (Persons), ...</p>
                    </div>
                     <div>
                        <h4 className="text-sm text-text-muted font-semibold">Estimated Rows</h4>
                        <p className="text-lg">~15,626</p>
                    </div>
                     <div>
                        <h4 className="text-sm text-text-muted font-semibold">Batch Size</h4>
                        <p className="text-lg">500</p>
                    </div>
                </div>
            </Card>

            <div className="flex justify-between mt-8">
                <Button onClick={handleBack} variant="secondary">Back</Button>
                <div className="flex items-center space-x-2">
                    <Button variant="secondary">Schedule</Button>
                    <Button onClick={handleStart}>Start Import</Button>
                </div>
            </div>
        </div>
    );
};

export default Step6ReviewRun;
