import React, { useState, useEffect, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Splash } from './components/Splash';
import { TechnicalBackground } from './components/TechnicalBackground';
import Home from './pages/Home';
import CountryDetail from './pages/CountryDetail';
import FreeSamples from './pages/FreeSamples';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading duration: 1.2–1.8 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <div className="relative min-h-screen">
        {/* Splash Screen - only on first load */}
        <Splash isLoading={isLoading} />

        {/* Background Canvas */}
        <TechnicalBackground />

        {!isLoading && (
          <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/region/:id" element={<CountryDetail />} />
              <Route path="/free-samples" element={<FreeSamples />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        )}
      </div>
    </Router>
  );
}
