import React from 'react';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import Button from '../components/Button';
import { MOCK_MAPPINGS } from '../constants';
import { PlusIcon } from '../components/icons/Icons';


const Mappings: React.FC = () => {
  return (
    <div>
      <PageHeader
        title="Mappings"
        description="Manage your reusable field mapping templates."
        actions={
            <Button>
                <PlusIcon className="w-4 h-4 mr-2" />
                New Mapping
            </Button>
        }
      />
      <Card>
        <div className="overflow-x-auto">
            <table className="w-full text-sm">
                <thead className="text-left text-text-muted bg-background-light">
                    <tr>
                        <th className="p-4 font-semibold">Name</th>
                        <th className="p-4 font-semibold">Source</th>
                        <th className="p-4 font-semibold">Module</th>
                        <th className="p-4 font-semibold">Version</th>
                        <th className="p-4 font-semibold">Updated</th>
                        <th className="p-4 font-semibold">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-background-lighter">
                    {MOCK_MAPPINGS.map(mapping => (
                        <tr key={mapping.id} className="hover:bg-background-light/50">
                            <td className="p-4 font-semibold text-text-primary">{mapping.name}</td>
                            <td className="p-4">{mapping.source}</td>
                            <td className="p-4">{mapping.module}</td>
                            <td className="p-4 text-text-muted">{mapping.version}</td>
                            <td className="p-4 text-text-muted">{mapping.updated}</td>
                            <td className="p-4">
                                <div className="flex space-x-2">
                                    <Button variant="secondary" size-sm>Edit</Button>
                                    <Button variant="ghost" size-sm>Duplicate</Button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </Card>
    </div>
  );
};

export default Mappings;
