import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import Button from '../components/Button';
import { MOCK_JOBS } from '../constants';
import { Job } from '../types';
import { FilterIcon } from '../components/icons/Icons';

const JobStatusBadge: React.FC<{ status: Job['status'] }> = ({ status }) => {
    const baseClasses = "px-2 py-0.5 text-xs font-semibold rounded-full inline-flex items-center";
    const statusClasses = {
        Success: "bg-green-500/20 text-green-400",
        Warning: "bg-yellow-500/20 text-yellow-400",
        Error: "bg-red-500/20 text-red-400",
        Running: "bg-blue-500/20 text-blue-400 animate-pulse",
    };
    return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
};

const LiveProgress: React.FC<{ job: Job }> = ({ job }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (job.status !== 'Running') {
            setProgress(100);
            return;
        }
        
        const interval = setInterval(() => {
            setProgress(prev => {
                const newProgress = prev + Math.random() * 10;
                return newProgress >= 100 ? 100 : newProgress;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [job.status]);
    
    if (job.status !== 'Running') return null;

    return (
        <div className="w-full bg-background-lighter rounded-full h-1.5 mt-1">
            <div className="bg-brand-primary h-1.5 rounded-full" style={{ width: `${progress}%` }}></div>
        </div>
    );
};


const Jobs: React.FC = () => {
  return (
    <div>
        <PageHeader
            title="Jobs & Runs"
            description="Monitor all your past and currently running migrations."
            actions={<Button variant="secondary"><FilterIcon className="w-4 h-4 mr-2" /> Filters</Button>}
        />
        <Card>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="text-left text-text-muted bg-background-light">
                        <tr>
                            <th className="p-4 font-semibold">#</th>
                            <th className="p-4 font-semibold">Source</th>
                            <th className="p-4 font-semibold">Entities</th>
                            <th className="p-4 font-semibold">Status</th>
                            <th className="p-4 font-semibold">Valid / Errors</th>
                            <th className="p-4 font-semibold">Time</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-background-lighter">
                        {MOCK_JOBS.map(job => (
                            <tr key={job.id} className="hover:bg-background-light/50">
                                <td className="p-4 font-mono text-brand-primary">{job.id}</td>
                                <td className="p-4">{job.source}</td>
                                <td className="p-4">{job.entities}</td>
                                <td className="p-4">
                                    <JobStatusBadge status={job.status} />
                                    <LiveProgress job={job} />
                                </td>
                                <td className="p-4">
                                    <span className="text-green-400">{job.rows.toLocaleString()}</span> / <span className="text-red-400">{job.errors?.toLocaleString() || 0}</span>
                                </td>
                                <td className="p-4 text-text-muted">{job.time}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    </div>
  );
};

export default Jobs;
