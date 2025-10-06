import React, { useState } from 'react';
import { useMigrationDispatch } from '../../context/MigrationContext';
import Card from '../Card';
import Button from '../Button';
import { ChevronDownIcon } from '../icons/Icons';

const initialMappings = [
    { from: 'first_name', to: 'person.firstName', status: 'Auto' },
    { from: 'last_name', to: 'person.lastName', status: 'Auto' },
    { from: 'email', to: 'person.emails[0].value', status: 'Mapped' },
    { from: 'phone', to: 'person.phones[0].e164', status: 'Transform' },
    { from: 'custom.favored_city', to: 'person.tags[]', status: 'Mapped' },
    { from: 'created_date', to: 'unmapped', status: 'Ignored' },
    { from: 'company_name', to: 'organization.name', status: 'Auto' },
];

const TARGET_FIELDS = {
    'Person': [
      { value: 'person.firstName', label: 'First Name' },
      { value: 'person.lastName', label: 'Last Name' },
      { value: 'person.emails[0].value', label: 'Email (Primary)' },
      { value: 'person.phones[0].e164', label: 'Phone (E.164)' },
      { value: 'person.tags[]', label: 'Tags' },
      { value: 'person.createdAt', label: 'Created At' },
    ],
    'Organization': [
      { value: 'organization.name', label: 'Company Name' },
      { value: 'organization.address', label: 'Address' },
    ],
    'System': [
      { value: 'unmapped', label: '— Do not import —' },
    ]
};

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    const statusStyles: { [key: string]: string } = {
        'Auto': 'bg-green-500/20 text-green-400',
        'Mapped': 'bg-blue-500/20 text-blue-400',
        'Transform': 'bg-indigo-500/20 text-indigo-400',
        'Ignored': 'bg-gray-500/20 text-gray-400',
    };
    return (
        <span className={`px-2 py-1 text-xs font-medium rounded-md ${statusStyles[status] || 'bg-background-lighter'}`}>
            {status}
        </span>
    );
};


const Step4FieldMapping: React.FC = () => {
    const dispatch = useMigrationDispatch();
    const [mappings, setMappings] = useState(initialMappings);

    const handleMappingChange = (index: number, newToValue: string) => {
        const newMappings = [...mappings];
        newMappings[index].to = newToValue;
        
        if (newToValue === 'unmapped') {
            newMappings[index].status = 'Ignored';
        } else if (newMappings[index].status === 'Ignored') {
            // If it was ignored before, and now it's mapped to something, change status to Mapped.
            newMappings[index].status = 'Mapped';
        }
        setMappings(newMappings);
    };

    const handleNext = () => dispatch({ type: 'SET_STEP', payload: 5 });
    const handleBack = () => dispatch({ type: 'SET_STEP', payload: 3 });
    

    return (
        <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-2">Step 4: Field Mapping (Persons)</h2>
            <p className="text-text-muted mb-6">Map your source data columns to the target fields. Use a template or create custom mappings.</p>
            
            <Card className="p-6 mb-6">
                <div className="flex justify-between items-center">
                    <div>
                        <span className="text-sm text-text-muted">Using Template:</span>
                        <p className="font-semibold">Pipedrive - Persons v2</p>
                    </div>
                    <Button variant="secondary">Change Template</Button>
                </div>
            </Card>

            <Card className="overflow-hidden">
                <div className="grid grid-cols-10 bg-background-light p-4 font-semibold text-sm text-text-muted border-b border-background-lighter">
                    <div className="col-span-4">Source Field</div>
                    <div className="col-span-1 text-center"></div>
                    <div className="col-span-4">Target Field</div>
                    <div className="col-span-1 text-right">Status</div>
                </div>
                <div>
                {mappings.map((m, i) => (
                    <div key={i} className="grid grid-cols-10 items-center p-4 border-b last:border-b-0 border-background-lighter hover:bg-background-light transition-colors">
                        <div className="col-span-4">
                            <span className="font-mono text-sm text-text-primary bg-background-lighter px-2 py-1 rounded">{m.from}</span>
                        </div>
                        <div className="col-span-1 text-center text-text-muted text-2xl font-light">&rarr;</div>
                        <div className="col-span-4">
                            <div className="relative">
                                <select
                                    value={m.to}
                                    onChange={(e) => handleMappingChange(i, e.target.value)}
                                    className="w-full appearance-none bg-background border border-background-lighter rounded-md py-2 pl-3 pr-8 text-sm focus:ring-brand-primary focus:border-brand-primary"
                                >
                                    {Object.entries(TARGET_FIELDS).map(([groupName, fields]) => (
                                        <optgroup label={groupName} key={groupName}>
                                            {fields.map(field => (
                                                <option key={field.value} value={field.value}>{field.label}</option>
                                            ))}
                                        </optgroup>
                                    ))}
                                </select>
                                <ChevronDownIcon className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
                            </div>
                            {m.to !== 'unmapped' && (
                                <p className="text-xs text-text-muted mt-1 font-mono pl-1">{m.to}</p>
                            )}
                        </div>
                        <div className="col-span-1 text-right">
                             <StatusBadge status={m.status} />
                        </div>
                    </div>
                ))}
                </div>
            </Card>

            <div className="flex justify-between mt-8">
                 <Button onClick={handleBack} variant="secondary">Back</Button>
                 <div className="flex items-center space-x-2">
                    <Button variant="secondary">Save mapping as v3</Button>
                    <Button onClick={handleNext}>Next</Button>
                 </div>
            </div>
        </div>
    );
};

export default Step4FieldMapping;