import React from 'react';

const StepPage = ({ step, title, description }) => {
    return (
        <div className="animate-fade-in">
            <div className="mb-12">
                <h1 className="text-5xl font-serif font-bold mb-4 tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
                    {title}
                </h1>
                <p className="text-xl text-secondary leading-relaxed max-w-2xl">
                    {description}
                </p>
            </div>

            <div className="card border-none bg-surface/50 backdrop-blur-sm min-h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-gray-200">
                <div className="text-center p-12">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-2xl font-serif font-bold text-gray-400">{step}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Workspace Content for {title}</h3>
                    <p className="text-secondary max-w-md mx-auto mb-8">
                        The detailed workbench for this step would be implemented here. Currently, use the secondary panel to sync with Lovable.
                    </p>
                    <div className="flex gap-4 justify-center">
                        <div className="px-4 py-2 bg-white rounded border text-xs font-mono text-gray-500">artifact_pending</div>
                        <div className="px-4 py-2 bg-white rounded border text-xs font-mono text-gray-500">v1.0.0</div>
                    </div>
                </div>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8">
                <div className="p-6 rounded-xl border bg-white">
                    <h4 className="font-bold mb-3 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-accent"></div>
                        Key Deliverable
                    </h4>
                    <p className="text-sm text-secondary">
                        A verified artifact stored in the KodNest Build System for step {step}.
                    </p>
                </div>
                <div className="p-6 rounded-xl border bg-white">
                    <h4 className="font-bold mb-3 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-accent"></div>
                        Verification Method
                    </h4>
                    <p className="text-sm text-secondary">
                        Automated consistency check between workspace and Lovable production build.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default StepPage;
