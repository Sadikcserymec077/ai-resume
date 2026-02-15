import React, { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import TopBar from '../components/TopBar';
import BuildPanel from '../components/BuildPanel';
import ProofFooter from '../components/ProofFooter';

const BuildLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(1);

    useEffect(() => {
        const path = location.pathname;
        if (path === '/rb/proof') {
            setCurrentStep(9);
            return;
        }
        const match = path.match(/\/rb\/(\d+)-/);
        if (match) {
            const stepNum = parseInt(match[1]);
            setCurrentStep(stepNum);

            // Basic Gating Logic
            if (stepNum > 1) {
                const prevStepArtifact = localStorage.getItem(`rb_step_${stepNum - 1}_artifact`);
                if (!prevStepArtifact) {
                    navigate(`/rb/0${stepNum - 1 < 10 ? '0' : ''}${stepNum - 1}-...`);
                    // Simplified: just redirect to previous step if no artifact
                    // Real logic needs the full path. I'll refine this.
                }
            }
        }
    }, [location.pathname, navigate]);

    // Better redirection logic
    const steps = [
        '01-problem', '02-market', '03-architecture',
        '04-hld', '05-lld', '06-build',
        '07-test', '08-ship'
    ];

    useEffect(() => {
        const path = location.pathname;
        const currentStepIndex = steps.findIndex(s => path.includes(s));

        if (currentStepIndex > 0) {
            for (let i = 0; i < currentStepIndex; i++) {
                if (!localStorage.getItem(`rb_step_${i + 1}_artifact`)) {
                    navigate(`/rb/${steps[i]}`);
                    break;
                }
            }
        } else if (path === '/rb/proof') {
            for (let i = 0; i < steps.length; i++) {
                if (!localStorage.getItem(`rb_step_${i + 1}_artifact`)) {
                    navigate(`/rb/${steps[i]}`);
                    break;
                }
            }
        }
    }, [location.pathname, navigate]);

    return (
        <div className="min-h-screen flex flex-col bg-[var(--color-bg)]">
            <TopBar step={currentStep} />

            <div className="flex-1 flex overflow-hidden">
                {/* Main Workspace (70%) */}
                <main className="flex-1 overflow-y-auto p-8" style={{ width: '70%' }}>
                    <div className="max-w-4xl mx-auto">
                        <Outlet />
                    </div>
                </main>

                {/* Secondary Build Panel (30%) */}
                <aside className="border-l bg-surface overflow-y-auto" style={{ width: '30%' }}>
                    <BuildPanel step={currentStep} />
                </aside>
            </div>

            <ProofFooter step={currentStep} />
        </div>
    );
};

export default BuildLayout;
