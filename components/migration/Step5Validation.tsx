import React from 'react';
import { useMigrationDispatch } from '../../context/MigrationContext';
import Card from '../Card';
import Button from '../Button';
import { CheckCircleIcon, AlertTriangleIcon, XIcon } from '../icons/Icons';

const validationResults = [
    { entity: 'Organizations', rows: 5210, valid: 5142, warnings: 62, errors: 0 },
    { entity: 'Persons', rows: 8302, valid: 8177, warnings: 0, errors: 125 },
    { entity: 'Deals', rows: 2114, valid: 2098, warnings: 12, errors: 4 },
];

const topIssues = [
    { count: 74, issue: 'invalid email format' },
    { count: 31, issue: 'phone not E.164 (+66...)' },
    { count: 20, issue: 'missing org reference' },
];

const Step5Validation: React.FC = () => {
    const dispatch = useMigrationDispatch();
    
    const handleNext = () => dispatch({ type: 'SET_STEP', payload: 6 });
    const handleBack = () => dispatch({ type: 'SET_STEP', payload: 4 });

    return (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-2">Step 5: Validation Summary</h2>
            <p className="text-text-muted mb-6">A dry-run has been performed on your data. Review the issues before proceeding.</p>

            <Card className="p-6 mb-6">
                <h3 className="text-lg font-semibold mb-4">Validation by Entity</h3>
                <div className="space-y-4">
                    {validationResults.map(result => (
                        <div key={result.entity}>
                            <div className="flex justify-between items-center mb-1">
                                <span className="font-semibold">{result.entity}: <span className="text-text-muted font-normal">{result.rows.toLocaleString()} rows</span></span>
                            </div>
                            <div className="w-full bg-background-lighter rounded-full h-4 flex overflow-hidden">
                                <div className="bg-green-500 h-4" style={{ width: `${(result.valid / result.rows) * 100}%` }}></div>
                                <div className="bg-yellow-500 h-4" style={{ width: `${(result.warnings / result.rows) * 100}%` }}></div>
                                <div className="bg-red-500 h-4" style={{ width: `${(result.errors / result.rows) * 100}%` }}></div>
                            </div>
                             <div className="flex justify-between text-xs mt-1.5 text-text-muted">
                                <span><CheckCircleIcon className="w-3 h-3 inline mr-1 text-green-500"/> Valid: {result.valid.toLocaleString()}</span>
                                {result.warnings > 0 && <span><AlertTriangleIcon className="w-3 h-3 inline mr-1 text-yellow-500"/> Warnings: {result.warnings.toLocaleString()}</span>}
                                {result.errors > 0 && <span><XIcon className="w-3 h-3 inline mr-1 text-red-500"/> Errors: {result.errors.toLocaleString()}</span>}
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

            <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Top Issues (Persons)</h3>
                 <ul className="space-y-2">
                    {topIssues.map((issue, index) => (
                        <li key={index} className="flex justify-between items-center text-sm">
                            <span className="text-text-secondary">{issue.count} rows &mdash; {issue.issue}</span>
                            <span className="font-mono text-red-400 p-1 bg-red-500/10 rounded">Error</span>
                        </li>
                    ))}
                </ul>
            </Card>

            <div className="flex justify-between mt-8">
                <Button onClick={handleBack} variant="secondary">Back</Button>
                <div className="flex items-center space-x-2">
                    <Button variant="secondary">Download issues.csv</Button>
                    <Button onClick={handleNext}>Next</Button>
                </div>
            </div>
        </div>
    );
};

export default Step5Validation;
