import React from 'react';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import Button from '../components/Button';
import { MOCK_ERRORS } from '../constants';
import { AlertTriangleIcon } from '../components/icons/Icons';

const Errors: React.FC = () => {
  return (
    <div>
        <PageHeader
            title="Errors & Fixes"
            description="Triage, fix, and retry rows that failed during import."
            actions={<Button><AlertTriangleIcon className="w-4 h-4 mr-2" />Retry All</Button>}
        />
        <Card>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="text-left text-text-muted bg-background-light">
                        <tr>
                            <th className="p-4 w-12"><input type="checkbox" className="bg-background-light border-gray-600 rounded" /></th>
                            <th className="p-4 font-semibold">Row</th>
                            <th className="p-4 font-semibold">Field</th>
                            <th className="p-4 font-semibold">Issue</th>
                            <th className="p-4 font-semibold">How to Fix</th>
                            <th className="p-4 font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-background-lighter">
                        {MOCK_ERRORS.map(error => (
                            <tr key={error.row} className="hover:bg-background-light/50">
                                <td className="p-4"><input type="checkbox" className="bg-background-light border-gray-600 rounded" /></td>
                                <td className="p-4 font-mono">{error.row}</td>
                                <td className="p-4 font-mono text-yellow-400">{error.field}</td>
                                <td className="p-4 text-red-400">{error.issue}</td>
                                <td className="p-4 text-text-muted">{error.fixSuggestion}</td>
                                <td className="p-4">
                                    <Button variant="ghost" size-sm>Edit Inline</Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
             <div className="p-4 border-t border-background-lighter flex justify-end space-x-2">
                <Button variant="secondary">Mark Resolved</Button>
                <Button>Retry Selected</Button>
            </div>
        </Card>
    </div>
  );
};

export default Errors;
