import React from 'react';
import { useMigrationState } from '../context/MigrationContext';
import Step1DataSource from '../components/migration/Step1DataSource';
import Step2ImportMode from '../components/migration/Step2ImportMode';
import Step3EntitiesFiles from '../components/migration/Step3EntitiesFiles';
import Step4FieldMapping from '../components/migration/Step4FieldMapping';
import Step5Validation from '../components/migration/Step5Validation';
import Step6ReviewRun from '../components/migration/Step6ReviewRun';
import StepIndicator from '../components/migration/StepIndicator';
import PageHeader from '../components/PageHeader';


const NewMigration: React.FC = () => {
    const { step } = useMigrationState();
    
    const renderStep = () => {
        switch (step) {
            case 1:
                return <Step1DataSource />;
            case 2:
                return <Step2ImportMode />;
            case 3:
                return <Step3EntitiesFiles />;
            case 4:
                return <Step4FieldMapping />;
            case 5:
                return <Step5Validation />;
            case 6:
                return <Step6ReviewRun />;
            default:
                return <Step1DataSource />;
        }
    };

    return (
        <div>
            <PageHeader
                title="New Migration"
                description="Follow these steps to import your data."
            />
            <div className="mb-12 flex justify-center">
                <StepIndicator currentStep={step} totalSteps={6} />
            </div>
            {renderStep()}
        </div>
    );
};

export default NewMigration;
