import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const ProofFooter = ({ step }) => {
    const navigate = useNavigate();
    const [canProceed, setCanProceed] = useState(false);

    useEffect(() => {
        const checkArtifact = () => {
            const artifact = localStorage.getItem(`rb_step_${step}_artifact`);
            setCanProceed(!!artifact);
        };

        checkArtifact();
        // Listen for storage changes (for when BuildPanel updates it)
        window.addEventListener('storage', checkArtifact);
        return () => window.removeEventListener('storage', checkArtifact);
    }, [step]);

    const steps = [
        '01-problem', '02-market', '03-architecture',
        '04-hld', '05-lld', '06-build',
        '07-test', '08-ship', 'proof'
    ];

    const isLastStep = step === 8;
    const isProofPage = step === 9;

    const handleNext = () => {
        if (canProceed || isProofPage) {
            navigate(`/rb/${steps[step]}`);
        }
    };

    const handleBack = () => {
        if (step > 1) {
            navigate(`/rb/${steps[step - 2]}`);
        }
    };

    if (isProofPage) return null;

    return (
        <footer className="h-20 border-t bg-surface flex items-center justify-between px-8 sticky bottom-0 z-50">
            <button
                onClick={handleBack}
                disabled={step === 1}
                className="btn btn-secondary gap-2 px-6 disabled:opacity-30"
            >
                <ChevronLeft size={18} />
                Back
            </button>

            <div className="flex items-center gap-6">
                <div className="text-right">
                    <p className="text-[10px] uppercase tracking-widest text-secondary font-bold">Current Progress</p>
                    <p className="text-xs font-serif italic">Step {step} Artifact: <span className={canProceed ? 'text-success' : 'text-error'}>{canProceed ? 'Verified' : 'Pending'}</span></p>
                </div>

                <button
                    onClick={handleNext}
                    disabled={!canProceed}
                    className="btn btn-primary gap-2 px-8 h-12 text-base shadow-lg shadow-accent/20"
                >
                    {isLastStep ? 'Go to Proof Page' : 'Next Step'}
                    <ChevronRight size={18} />
                </button>
            </div>
        </footer>
    );
};

export default ProofFooter;
