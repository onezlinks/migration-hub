import React, { useCallback, useState } from 'react';
import { useMigrationState, useMigrationDispatch } from '../../context/MigrationContext';
import Card from '../Card';
import Button from '../Button';
import { ImportMode } from '../../types';
import { UploadCloudIcon, FileTextIcon, XIcon, CheckCircleIcon, AlertTriangleIcon } from '../icons/Icons';

const FileDropzone: React.FC<{ entityId: string }> = ({ entityId }) => {
    const { importMode, files, dataSource } = useMigrationState();
    const dispatch = useMigrationDispatch();
    const [isDragging, setIsDragging] = useState(false);

    const entity = dataSource?.entities.find(e => e.id === entityId);
    const entityFiles = files[entityId] || [];

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            dispatch({ type: 'ADD_FILES', payload: { entityId, files: Array.from(e.target.files) } });
        }
    };
    
    const handleRemoveFile = (fileName: string) => {
        dispatch({ type: 'REMOVE_FILE', payload: { entityId, fileName } });
    };

    const onDragEnter = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    }, []);

    const onDragLeave = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    }, []);

    const onDragOver = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
    }, []);

    const onDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            dispatch({ type: 'ADD_FILES', payload: { entityId, files: Array.from(e.dataTransfer.files) } });
            e.dataTransfer.clearData();
        }
    }, [dispatch, entityId]);

    const renderInput = () => {
        if (importMode === ImportMode.UPLOAD) {
            return (
                 <label 
                    onDragEnter={onDragEnter}
                    onDragLeave={onDragLeave}
                    onDragOver={onDragOver}
                    onDrop={onDrop}
                    htmlFor={`file-upload-${entityId}`} className={`relative flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-background hover:bg-background-lighter transition-colors ${isDragging ? 'border-brand-primary' : 'border-background-lighter'}`}>
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <UploadCloudIcon className="w-8 h-8 mb-3 text-text-muted"/>
                        <p className="mb-2 text-sm text-text-muted"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                        <p className="text-xs text-text-muted">CSV or XLSX (MAX. 50MB)</p>
                    </div>
                    <input id={`file-upload-${entityId}`} type="file" className="hidden" multiple onChange={handleFileChange} accept=".csv,.xlsx"/>
                </label>
            );
        }
        return (
            <input type="text" placeholder="Paste Google Drive link here" className="w-full px-4 py-2 bg-background border border-background-lighter rounded-md focus:ring-brand-primary focus:border-brand-primary"/>
        );
    }

    return (
        <Card className="p-4">
            <h3 className="font-semibold mb-2">{entity?.name} Files</h3>
            {renderInput()}
             {entityFiles.length > 0 && (
                <div className="mt-4 space-y-2">
                    {entityFiles.map((f, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-background rounded-md text-sm">
                            <div className="flex items-center">
                                <FileTextIcon className="w-4 h-4 mr-2 text-text-muted" />
                                <span className="text-text-secondary">{f.file.name}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                {/* Mock validation status */}
                                {index % 3 === 0 && <CheckCircleIcon className="w-4 h-4 text-green-500" />}
                                {index % 3 === 1 && <AlertTriangleIcon className="w-4 h-4 text-yellow-500" />}
                                <button onClick={() => handleRemoveFile(f.file.name)} className="text-text-muted hover:text-red-500">
                                    <XIcon className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            <div className="mt-4 text-xs text-text-muted">
                <span className="font-semibold">Expected headers:</span> {entity?.expectedHeaders.join(', ')}...
            </div>
            <div className="text-right mt-2">
                <Button variant="ghost" size-sm>Validate Sample</Button>
            </div>
        </Card>
    );
};

const Step3EntitiesFiles: React.FC = () => {
    const { dataSource, selectedEntities } = useMigrationState();
    const dispatch = useMigrationDispatch();
    
    const handleNext = () => dispatch({ type: 'SET_STEP', payload: 4 });
    const handleBack = () => dispatch({ type: 'SET_STEP', payload: 2 });
    
    const handleToggleEntity = (entityId: string) => {
        dispatch({ type: 'TOGGLE_ENTITY', payload: entityId });
    };

    if (!dataSource) return <div>Error: Data source not selected.</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-2">Step 3: Entities & Files <span className="text-base font-normal text-text-muted">(Source: {dataSource.name})</span></h2>
            <p className="text-text-muted mb-6">Select the entities you want to migrate and provide the corresponding data files.</p>
            
            <div className="mb-6">
                <h3 className="font-semibold text-text-primary mb-3">Select entities:</h3>
                <div className="flex flex-wrap gap-2">
                    {dataSource.entities.map(entity => (
                        <button
                            key={entity.id}
                            onClick={() => handleToggleEntity(entity.id)}
                            className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${selectedEntities[entity.id] ? 'bg-brand-primary text-white border-brand-primary' : 'bg-background-light border-background-lighter hover:border-gray-500'}`}
                        >
                           {selectedEntities[entity.id] && <CheckCircleIcon className="w-4 h-4 inline mr-1.5" />}
                           {entity.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {dataSource.entities
                    .filter(entity => selectedEntities[entity.id])
                    .map(entity => (
                        <FileDropzone key={entity.id} entityId={entity.id} />
                ))}
            </div>

            <div className="flex justify-between mt-8">
                <Button onClick={handleBack} variant="secondary">Back</Button>
                <Button onClick={handleNext}>Next</Button>
            </div>
        </div>
    );
};

export default Step3EntitiesFiles;
