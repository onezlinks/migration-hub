import React from 'react';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';

const Settings: React.FC = () => {
  return (
    <div>
      <PageHeader
        title="Settings"
        description="Manage your account, organization, and application settings."
      />
      <Card className="p-8">
        <h2 className="text-xl font-semibold mb-4">Application Settings</h2>
        <p className="text-text-muted">This is a placeholder for the settings page. Configuration options for API keys, notifications, and user management would appear here.</p>
      </Card>
    </div>
  );
};

export default Settings;
