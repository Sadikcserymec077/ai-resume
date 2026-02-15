import React from 'react';
import { CheckCircle2, Clock, Play } from 'lucide-react';

const TopBar = ({ step }) => {
    const isProofPage = step === 9;

    const getStatus = () => {
        if (isProofPage) return { label: 'Finalizing', icon: <Play size={14} />, color: 'var(--color-accent)' };
        const artifact = localStorage.getItem(`rb_step_${step}_artifact`);
        if (artifact) return { label: 'Completed', icon: <CheckCircle2 size={14} />, color: 'var(--color-success)' };
        return { label: 'In Progress', icon: <Clock size={14} />, color: 'var(--color-warning)' };
    };

    const status = getStatus();

    return (
        <header className="h-16 border-b bg-surface flex items-center justify-between px-6 sticky top-0 z-50">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-black rounded flex items-center justify-center text-white font-serif font-bold text-lg" style={{ backgroundColor: 'var(--color-accent)' }}>R</div>
                <span className="font-serif font-bold text-lg tracking-tight">AI Resume Builder</span>
            </div>

            <div className="flex flex-col items-center">
                <span className="text-xs font-medium text-secondary uppercase tracking-wider">
                    Project 3 — {isProofPage ? 'Final Submission' : `Step ${step} of 8`}
                </span>
                {!isProofPage && (
                    <div className="w-48 h-1 bg-gray-100 rounded-full mt-1 overflow-hidden">
                        <div
                            className="h-full bg-accent transition-all duration-500"
                            style={{
                                width: `${(step / 8) * 100}%`,
                                backgroundColor: 'var(--color-accent)'
                            }}
                        />
                    </div>
                )}
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border"
                style={{ color: status.color, borderColor: status.color + '40', backgroundColor: status.color + '10' }}>
                {status.icon}
                <span>{status.label}</span>
            </div>
        </header>
    );
};

export default TopBar;
