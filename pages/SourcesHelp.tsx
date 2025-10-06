import React from 'react';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import { DATA_SOURCES } from '../constants';
import { Link } from 'react-router-dom';

const SourcesHelp: React.FC = () => {
  return (
    <div>
        <PageHeader
            title="Sources & Help"
            description="Find guides, sample files, and tips for each supported data source."
        />
        <div className="space-y-4">
            {DATA_SOURCES.map(source => (
                <Card key={source.id} className="p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="flex items-center">
                        <div className="text-brand-primary mr-4">{source.icon}</div>
                        <div>
                            <h3 className="font-semibold text-lg">{source.name}</h3>
                            <p className="text-sm text-text-muted">{source.exportHelp}</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-brand-primary font-semibold">
                       <Link to="#" className="hover:underline">Export Guide</Link>
                       <span className="text-text-muted">|</span>
                       <Link to="#" className="hover:underline">Sample Files</Link>
                       <span className="text-text-muted">|</span>
                       <Link to="#" className="hover:underline">Mapping Tips</Link>
                    </div>
                </Card>
            ))}
        </div>
    </div>
  );
};

export default SourcesHelp;
