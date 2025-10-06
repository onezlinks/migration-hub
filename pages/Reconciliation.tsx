import React from 'react';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import Button from '../components/Button';
import { MOCK_RECONCILIATION } from '../constants';
import { CheckCircleIcon, AlertTriangleIcon } from '../components/icons/Icons';

const Reconciliation: React.FC = () => {
  return (
    <div>
        <PageHeader
            title="Reconciliation - Job #1299"
            description="Compare source row counts against target row counts to ensure data integrity."
        />
        <Card>
            <div className="p-6">
                <h3 className="text-lg font-semibold mb-4">Source vs Target (by Entity)</h3>
                <div className="space-y-4">
                    {MOCK_RECONCILIATION.map(item => (
                        <div key={item.entity} className="p-4 bg-background rounded-lg flex justify-between items-center">
                            <div>
                                <h4 className="font-semibold">{item.entity}</h4>
                                <p className="text-sm text-text-muted">
                                    Source: <span className="font-mono text-text-secondary">{item.sourceCount.toLocaleString()}</span> | Target: <span className="font-mono text-text-secondary">{item.targetCount.toLocaleString()}</span>
                                </p>
                            </div>
                            <div className="flex items-center text-sm">
                                {item.status === 'ok' ? (
                                    <span className="flex items-center text-green-400">
                                        <CheckCircleIcon className="w-5 h-5 mr-2" /> Matched
                                    </span>
                                ) : (
                                     <span className="flex items-center text-yellow-400">
                                        <AlertTriangleIcon className="w-5 h-5 mr-2" /> {item.details}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="p-4 border-t border-background-lighter flex justify-end space-x-2">
                <Button variant="secondary">Download summary.json</Button>
                <Button variant="secondary">Export counts.csv</Button>
            </div>
        </Card>
    </div>
  );
};

export default Reconciliation;
