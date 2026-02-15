import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import BuildLayout from './layouts/BuildLayout';
import StepPage from './pages/StepPage';
import ProofPage from './pages/ProofPage';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Navigate to="/rb/01-problem" replace />} />

                <Route path="/rb" element={<BuildLayout />}>
                    <Route path="01-problem" element={<StepPage step={1} title="The Problem" description="Define the pain points in current resume building processes." />} />
                    <Route path="02-market" element={<StepPage step={2} title="Market Analysis" description="Research existing solutions and identify your unique value proposition." />} />
                    <Route path="03-architecture" element={<StepPage step={3} title="System Architecture" description="Design the high-level architecture of your AI Resume Builder." />} />
                    <Route path="04-hld" element={<StepPage step={4} title="High Level Design" description="Define the main components and their interactions." />} />
                    <Route path="05-lld" element={<StepPage step={5} title="Low Level Design" description="Detail the data structures, API endpoints, and internal logic." />} />
                    <Route path="06-build" element={<StepPage step={6} title="Core Build" description="Implement the core features using Lovable and React." />} />
                    <Route path="07-test" element={<StepPage step={7} title="Testing & QA" description="Run comprehensive tests to ensure reliability and performance." />} />
                    <Route path="08-ship" element={<StepPage step={8} title="Deployment" description="Ship your application to production and verify the live build." />} />
                    <Route path="proof" element={<ProofPage />} />
                </Route>

                <Route path="*" element={<Navigate to="/rb/01-problem" replace />} />
            </Routes>
        </Router>
    );
}

export default App;
