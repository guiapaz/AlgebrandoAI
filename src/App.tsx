/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Calculator, LineChart, FileText, GraduationCap } from 'lucide-react';
import QuadraticSolver from './components/QuadraticSolver';
import LinearSystemSolver from './components/LinearSystemSolver';
import { Encyclopedia } from './components/Encyclopedia';
import { ProblemSet } from './components/ProblemSet';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type Tab = 'quadratic' | 'linear' | 'theory' | 'problems';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('quadratic');

  const tabs = [
    { id: 'quadratic', label: 'Funciones Cuadráticas', icon: Calculator },
    { id: 'linear', label: 'Sistemas Lineales', icon: LineChart },
    { id: 'theory', label: 'Enciclopedia', icon: BookOpen },
    { id: 'problems', label: 'Problemario', icon: FileText },
  ] as const;

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-gray-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <GraduationCap className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-serif italic font-bold text-gray-900 leading-tight">AlgebrAI</h1>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Álgebra Intermedia • 3er Año</p>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2",
                    activeTab === tab.id 
                      ? "bg-blue-50 text-blue-700 shadow-sm" 
                      : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                  )}
                >
                  <tab.icon size={16} />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Nav */}
      <div className="md:hidden bg-white border-b border-gray-200 px-4 py-2 flex overflow-x-auto gap-2 no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "whitespace-nowrap px-4 py-2 rounded-full text-xs font-medium transition-all flex items-center gap-2 shrink-0",
              activeTab === tab.id 
                ? "bg-blue-50 text-blue-700" 
                : "text-gray-500 hover:bg-gray-100"
            )}
          >
            <tab.icon size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'quadratic' && <QuadraticSolver />}
            {activeTab === 'linear' && <LinearSystemSolver />}
            {activeTab === 'theory' && <Encyclopedia />}
            {activeTab === 'problems' && <ProblemSet />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-500 font-serif italic">
            "El álgebra es el lenguaje en el que se escribe el universo."
          </p>
          <div className="mt-4 flex justify-center gap-6 text-xs text-gray-400 uppercase tracking-widest font-bold">
            <span>Cálculo</span>
            <span>Gráfica</span>
            <span>Teoría</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
