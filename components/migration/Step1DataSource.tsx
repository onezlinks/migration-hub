import React, { useState } from 'react';
import { DATA_SOURCES } from '../../constants';
import { useMigrationDispatch } from '../../context/MigrationContext';
import { DataSource } from '../../types';
import Card from '../Card';
import { SearchIcon } from '../icons/Icons';
import Button from '../Button';

const Step1DataSource: React.FC = () => {
    const dispatch = useMigrationDispatch();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSource, setSelectedSource] = useState<DataSource | null>(null);

    const filteredSources = DATA_SOURCES.filter(source =>
        source.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSelectSource = (source: DataSource) => {
        setSelectedSource(source);
    };

    const handleNext = () => {
        if (selectedSource) {
            dispatch({ type: 'SET_DATA_SOURCE', payload: selectedSource });
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-2">Step 1: Select Data Source</h2>
            <p className="text-text-muted mb-6">Choose your current data vendor to load presets and view a tailored export guide.</p>
            
            <div className="relative mb-6">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                    type="text"
                    placeholder="Search sources like Pipedrive, Zoho, Salesforce..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-background-light border border-background-lighter rounded-md focus:ring-brand-primary focus:border-brand-primary"
                />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
                {filteredSources.map(source => (
                    <button
                        key={source.id}
                        onClick={() => handleSelectSource(source)}
                        className={`p-4 border rounded-lg text-center transition-all duration-200 ${selectedSource?.id === source.id ? 'bg-brand-primary/20 border-brand-primary ring-2 ring-brand-primary' : 'bg-background-light border-background-lighter hover:border-brand-primary/50'}`}
                    >
                        <div className="text-brand-primary mx-auto mb-2 w-8 h-8 flex items-center justify-center">{source.icon}</div>
                        <span className="font-semibold text-text-primary">{source.name}</span>
                    </button>
                ))}
            </div>

            {selectedSource && (
                <Card className="p-4 mb-6 bg-background">
                    <h3 className="font-semibold text-text-primary mb-2">Export Help for {selectedSource.name}:</h3>
                    <p className="text-text-muted text-sm">{selectedSource.exportHelp}</p>
                    <a href="#" className="text-sm text-brand-primary hover:underline mt-2 inline-block">View full guide</a>
                </Card>
            )}

            <div className="flex justify-end mt-8">
                <Button onClick={handleNext} disabled={!selectedSource}>
                    Next
                </Button>
            </div>
        </div>
    );
};

export default Step1DataSource;
