import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import Button from '../components/Button';
import { MOCK_JOBS } from '../constants';
import { CheckCircleIcon, PlusIcon, GitBranchIcon, HelpCircleIcon } from '../components/icons/Icons';

const JobStatusBadge: React.FC<{ status: 'Success' | 'Warning' | 'Error' | 'Running' }> = ({ status }) => {
    const baseClasses = "px-2 py-0.5 text-xs font-semibold rounded-full inline-flex items-center";
    const statusClasses = {
        Success: "bg-green-500/20 text-green-400",
        Warning: "bg-yellow-500/20 text-yellow-400",
        Error: "bg-red-500/20 text-red-400",
        Running: "bg-blue-500/20 text-blue-400 animate-pulse",
    };
    return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
};


const Dashboard: React.FC = () => {
  const hasJobs = MOCK_JOBS.length > 0;
  
  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's a quick overview of your migration activities."
        actions={
            <>
              <Link to="/new-migration">
                <Button>
                    <PlusIcon className="w-4 h-4 mr-2" />
                    New Migration
                </Button>
              </Link>
            </>
        }
      />
      
      <div className="space-y-6">
        <Card className="p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
             <div className="flex items-center space-x-4">
                <Link to="/new-migration"><Button variant="secondary"><PlusIcon className="w-4 h-4 mr-2" />New Migration</Button></Link>
                <Link to="/mappings"><Button variant="secondary"><GitBranchIcon className="w-4 h-4 mr-2" />Manage Mappings</Button></Link>
                <Link to="/sources-help"><Button variant="secondary"><HelpCircleIcon className="w-4 h-4 mr-2" />Help</Button></Link>
             </div>
             <div className="flex items-center space-x-4 text-sm text-text-muted">
                <span className="flex items-center"><CheckCircleIcon className="w-4 h-4 mr-1.5 text-green-500"/> Upload OK</span>
                <span className="flex items-center"><CheckCircleIcon className="w-4 h-4 mr-1.5 text-green-500"/> Drive Connected</span>
                <span className="flex items-center"><CheckCircleIcon className="w-4 h-4 mr-1.5 text-green-500"/> Queues Running</span>
             </div>
        </Card>

        <Card>
            <div className="p-4 border-b border-background-lighter">
                 <h3 className="font-semibold">Recent Jobs</h3>
            </div>
            {hasJobs ? (
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="text-left text-text-muted">
                        <tr>
                            <th className="p-4 font-semibold">Job ID</th>
                            <th className="p-4 font-semibold">Source</th>
                            <th className="p-4 font-semibold">Entities</th>
                            <th className="p-4 font-semibold">Status</th>
                            <th className="p-4 font-semibold text-right">Rows</th>
                            <th className="p-4 font-semibold text-right">Time</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-background-lighter">
                        {MOCK_JOBS.slice(0, 5).map(job => (
                            <tr key={job.id} className="hover:bg-background-light/50">
                                <td className="p-4 text-brand-primary font-mono">{job.id}</td>
                                <td className="p-4">{job.source}</td>
                                <td className="p-4">{job.entities}</td>
                                <td className="p-4"><JobStatusBadge status={job.status} /></td>
                                <td className="p-4 text-right font-mono">{job.rows.toLocaleString()}</td>
                                <td className="p-4 text-right text-text-muted">{job.time}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            ) : (
                <div className="p-12 text-center text-text-muted">
                    <p>No runs yet. Start by selecting your <Link to="/new-migration" className="text-brand-primary font-semibold hover:underline">Data Source</Link>.</p>
                </div>
            )}
        </Card>

        <Card className="p-4 text-center">
            <p className="text-sm text-text-muted">Today: Imported <span className="font-semibold text-text-primary">15,656</span> | Failures <span className="font-semibold text-red-400">0.3%</span> | Retries open: <span className="font-semibold text-yellow-400">3</span></p>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
