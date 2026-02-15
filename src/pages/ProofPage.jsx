import React, { useState } from 'react';
import { CheckCircle2, Github, ExternalLink, Rocket, Copy, Check } from 'lucide-react';

const ProofPage = () => {
    const [links, setLinks] = useState({
        lovable: '',
        github: '',
        deploy: ''
    });
    const [copied, setCopied] = useState(false);

    const steps = [
        'Problem definition', 'Market Analysis', 'System Architecture',
        'High Level Design', 'Low Level Design', 'Core Build',
        'Testing & QA', 'Deployment'
    ];

    const getStepStatus = (index) => {
        const artifact = localStorage.getItem(`rb_step_${index + 1}_artifact`);
        return !!artifact;
    };

    const handleCopy = () => {
        const text = `Final Submission: Project 3\nLinks:\n- Lovable: ${links.lovable}\n- GitHub: ${links.github}\n- Deploy: ${links.deploy}`;
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="animate-fade-in max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-6 text-white">
                    <Rocket size={40} />
                </div>
                <h1 className="text-5xl font-serif font-bold mb-4 tracking-tight">Final Submission</h1>
                <p className="text-xl text-secondary">Review your progress and submit your Project 3 artifacts.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="card">
                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                        <CheckCircle2 size={20} className="text-accent" />
                        Build Track Progress
                    </h3>
                    <div className="space-y-4">
                        {steps.map((step, i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded bg-gray-50 border border-gray-100">
                                <span className="text-sm font-medium text-secondary">{i + 1}. {step}</span>
                                {getStepStatus(i) ? (
                                    <CheckCircle2 size={18} className="text-success" />
                                ) : (
                                    <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="card bg-accent text-white border-none shadow-2xl shadow-accent/20">
                    <h3 className="text-lg font-bold mb-6">Submission Links</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-[10px] uppercase tracking-widest font-bold opacity-70 mb-2">Lovable Link</label>
                            <div className="relative">
                                <ExternalLink size={16} className="absolute left-3 top-3 opacity-50" />
                                <input
                                    className="w-full bg-white/10 border border-white/20 rounded-md py-2.5 pl-10 pr-3 text-sm focus:outline-none focus:bg-white/20 transition-all placeholder:text-white/30"
                                    placeholder="https://lovable.dev/projects/..."
                                    value={links.lovable}
                                    onChange={(e) => setLinks({ ...links, lovable: e.target.value })}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-[10px] uppercase tracking-widest font-bold opacity-70 mb-2">GitHub Repo Link</label>
                            <div className="relative">
                                <Github size={16} className="absolute left-3 top-3 opacity-50" />
                                <input
                                    className="w-full bg-white/10 border border-white/20 rounded-md py-2.5 pl-10 pr-3 text-sm focus:outline-none focus:bg-white/20 transition-all placeholder:text-white/30"
                                    placeholder="https://github.com/..."
                                    value={links.github}
                                    onChange={(e) => setLinks({ ...links, github: e.target.value })}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-[10px] uppercase tracking-widest font-bold opacity-70 mb-2">Live Deploy Link</label>
                            <div className="relative">
                                <Rocket size={16} className="absolute left-3 top-3 opacity-50" />
                                <input
                                    className="w-full bg-white/10 border border-white/20 rounded-md py-2.5 pl-10 pr-3 text-sm focus:outline-none focus:bg-white/20 transition-all placeholder:text-white/30"
                                    placeholder="https://...vercel.app"
                                    value={links.deploy}
                                    onChange={(e) => setLinks({ ...links, deploy: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={handleCopy}
                        className="w-full mt-8 bg-white text-accent h-12 rounded-md font-bold flex items-center justify-center gap-2 hover:bg-white/90 transition-colors"
                    >
                        {copied ? <Check size={18} /> : <Copy size={18} />}
                        {copied ? 'Copied Details' : 'Copy Final Submission'}
                    </button>
                    <p className="text-[10px] text-center mt-4 opacity-70">
                        Authorized by KodNest Premium Build System
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ProofPage;
