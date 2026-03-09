/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Calculator, LineChart, FileText, GraduationCap, Moon, Sun } from 'lucide-react';
import QuadraticSolver from './components/QuadraticSolver';
import LinearSystemSolver from './components/LinearSystemSolver';
import { Encyclopedia } from './components/Encyclopedia';
import { ProblemSet } from './components/ProblemSet';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Función de utilidad para combinar clases de Tailwind CSS de forma segura.
 * Utiliza `clsx` para la lógica condicional y `twMerge` para resolver conflictos de clases.
 * 
 * @param {...ClassValue[]} inputs - Clases de Tailwind o condiciones a evaluar.
 * @returns {string} Una cadena de texto con las clases combinadas y optimizadas.
 */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Tipos de pestañas disponibles en la navegación principal.
 * @typedef {'quadratic' | 'linear' | 'theory' | 'problems'} Tab
 */
type Tab = 'quadratic' | 'linear' | 'theory' | 'problems';

/**
 * Componente principal de la aplicación AlgebrAI.
 * Gestiona el estado global, la navegación entre secciones (pestañas) y el tema (claro/oscuro).
 * 
 * Fases del proyecto integradas aquí:
 * 1. Resolución de Ecuaciones Cuadráticas
 * 2. Resolución de Sistemas Lineales
 * 3. Enciclopedia Teórica
 * 4. Problemario Práctico
 * 
 * @component
 */
export default function App() {
  // Estado para controlar la pestaña activa actualmente
  const [activeTab, setActiveTab] = useState<Tab>('quadratic');
  
  // Estado para el modo oscuro, inicializado según la preferencia del sistema o clase existente
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark') || 
             window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Efecto secundario para aplicar o remover la clase 'dark' en el elemento raíz (HTML)
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  /**
   * Alterna el estado del modo oscuro.
   */
  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  // Definición de las pestañas de navegación con sus respectivos íconos
  const tabs = [
    { id: 'quadratic', label: 'Funciones Cuadráticas', icon: Calculator },
    { id: 'linear', label: 'Sistemas Lineales', icon: LineChart },
    { id: 'theory', label: 'Enciclopedia', icon: BookOpen },
    { id: 'problems', label: 'Problemario', icon: FileText },
  ] as const;

  return (
    <div className="min-h-screen bg-[#F8F9FA] dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans selection:bg-blue-100 dark:selection:bg-blue-900 selection:text-blue-900 dark:selection:text-blue-100 transition-colors duration-200">
      {/* Encabezado Principal */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 dark:bg-blue-500 p-2 rounded-lg">
                <GraduationCap className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-serif italic font-bold text-gray-900 dark:text-white leading-tight">AlgebrAI</h1>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 dark:text-gray-400 font-bold">Álgebra Intermedia • 3er Año</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Navegación de Escritorio */}
              <nav className="hidden md:flex items-center gap-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2",
                      activeTab === tab.id 
                        ? "bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-400 shadow-sm" 
                        : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700"
                    )}
                  >
                    <tab.icon size={16} />
                    {tab.label}
                  </button>
                ))}
              </nav>
              {/* Botón para alternar Modo Oscuro */}
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="Alternar modo oscuro"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navegación Móvil */}
      <div className="md:hidden bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-2 flex overflow-x-auto gap-2 no-scrollbar transition-colors duration-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "whitespace-nowrap px-4 py-2 rounded-full text-xs font-medium transition-all flex items-center gap-2 shrink-0",
              activeTab === tab.id 
                ? "bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-400" 
                : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
            )}
          >
            <tab.icon size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Contenido Principal con Animaciones de Transición */}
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

      {/* Pie de Página */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-8 mt-12 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400 font-serif italic">
            "El álgebra es el lenguaje en el que se escribe el universo."
          </p>
          <div className="mt-4 flex justify-center gap-6 text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest font-bold">
            <span>Cálculo</span>
            <span>Gráfica</span>
            <span>Teoría</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
