import React, { useState, useEffect } from 'react';
import { Copy, ExternalLink, Check, AlertCircle, ImagePlus } from 'lucide-react';

const BuildPanel = ({ step }) => {
    const [prompt, setPrompt] = useState('');
    const [copied, setCopied] = useState(false);
    const [status, setStatus] = useState(localStorage.getItem(`rb_step_${step}_status`) || 'idle');

    useEffect(() => {
        // Mock prompt generation based on step
        const prompts = {
            1: "Build a 'Problem Definition' section for an AI Resume Builder. Focus on ATS rejection and slow manual editing...",
            2: "Create a Market Analysis dashboard mockup showing the size of the HR Tech market and competitor gaps...",
            3: "Generate a Mermaid.js diagram for a serverless AI resume processing pipeline...",
            4: "Create a High Level Design document for a React + Tailwind frontend connecting to a FastAPI backend...",
            5: "Write the TypeScript interfaces for a Resume schema including WorkExperience and Skills objects...",
            6: "Build a responsive React component for uploading a PDF and showing a real-time AI parsing state...",
            7: "Generate a Vitest test suite for validating resume schema parsing logic...",
            8: "Create a CI/CD pipeline script for deploying to GitHub Pages with automated builds..."
        };
        setPrompt(prompts[step] || '');
        setStatus(localStorage.getItem(`rb_step_${step}_status`) || 'idle');
    }, [step]);

    const handleCopy = () => {
        navigator.clipboard.writeText(prompt);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleStatus = (newStatus) => {
        setStatus(newStatus);
        localStorage.setItem(`rb_step_${step}_status`, newStatus);
        if (newStatus === 'success') {
            // Mock artifact for gating
            localStorage.setItem(`rb_step_${step}_artifact`, `artifact_for_step_${step}`);
            window.dispatchEvent(new Event('storage')); // Trigger re-render in pages if needed
        }
    };

    if (step > 8) return <div className="p-6 text-center text-secondary">Final Submission Mode</div>;

    return (
        <div className="p-6 flex flex-col gap-6 h-full">
            <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-secondary mb-3">Copy This Into Lovable</h3>
                <div className="relative">
                    <textarea
                        className="textarea w-full font-mono text-xs leading-relaxed"
                        value={prompt}
                        readOnly
                    />
                    <button
                        onClick={handleCopy}
                        className="absolute top-2 right-2 p-2 bg-surface border rounded shadow-sm hover:bg-gray-50 transition-colors"
                        title="Copy to clipboard"
                    >
                        {copied ? <Check size={14} className="text-success" /> : <Copy size={14} />}
                    </button>
                </div>
            </div>

            <a
                href="https://lovable.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full gap-2 h-12"
            >
                <ExternalLink size={18} />
                Build in Lovable
            </a>

            <div className="border-t pt-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-secondary mb-3">Execution Status</h3>
                <div className="grid grid-cols-1 gap-2">
                    <button
                        onClick={() => handleStatus('success')}
                        className={`btn w-full justify-start gap-3 ${status === 'success' ? 'bg-success-bg text-success border-success' : 'btn-secondary text-success hover:bg-success-bg'}`}
                    >
                        <Check size={18} />
                        It Worked
                    </button>
                    <button
                        onClick={() => handleStatus('error')}
                        className={`btn w-full justify-start gap-3 ${status === 'error' ? 'bg-error-bg text-error border-error' : 'btn-secondary text-error hover:bg-error-bg'}`}
                    >
                        <AlertCircle size={18} />
                        Error
                    </button>
                    <button
                        className="btn btn-secondary w-full justify-start gap-3"
                    >
                        <ImagePlus size={18} />
                        Add Screenshot
                    </button>
                </div>
            </div>

            {status === 'success' && (
                <div className="mt-auto p-4 bg-success-bg rounded-lg border border-success/20 animate-fade-in">
                    <p className="text-xs text-success font-medium">Step {step} verified. You can now proceed to the next step.</p>
                </div>
            )}
        </div>
    );
};

export default BuildPanel;
