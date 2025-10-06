import React from 'react';

interface PageHeaderProps {
  title: string;
  description: string;
  actions?: React.ReactNode;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, description, actions }) => {
  return (
    <div className="mb-8">
        <div className="flex justify-between items-center">
            <div>
                <h1 className="text-3xl font-bold text-text-primary">{title}</h1>
                <p className="mt-1 text-text-muted">{description}</p>
            </div>
            {actions && <div className="flex items-center space-x-2">{actions}</div>}
        </div>
    </div>
  );
};

export default PageHeader;
