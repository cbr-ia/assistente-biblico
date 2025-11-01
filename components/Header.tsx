import React, { useState, useEffect, useRef } from 'react';
import ModeSelector from './ModeSelector';
import UserCounter from './UserCounter';
import type { ChatMode } from '../types';
import type { FontSize } from '../App';

interface HeaderProps {
  currentMode: ChatMode;
  onModeChange: (mode: ChatMode) => void;
  fontSize: FontSize;
  onFontSizeChange: (size: FontSize) => void;
  onToggleNav: () => void;
  onToggleBookmarks: () => void;
  onLogout: () => void;
  isMobile: boolean;
  isDesktopLayout: boolean;
}

const Header: React.FC<HeaderProps> = ({ 
  currentMode, 
  onModeChange, 
  fontSize, 
  onFontSizeChange, 
  onToggleNav,
  onToggleBookmarks,
  onLogout,
  isMobile,
  isDesktopLayout
}) => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) {
        setIsSettingsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  const cycleFontSize = () => {
    const sizes: FontSize[] = ['text-sm', 'text-base', 'text-lg'];
    const currentIndex = sizes.indexOf(fontSize);
    const nextIndex = (currentIndex + 1) % sizes.length;
    onFontSizeChange(sizes[nextIndex]);
  };

  return (
    <header className="bg-white shadow-md p-4 flex flex-col sm:flex-row justify-between items-center z-10 border-b border-gray-200">
      <div className="flex items-center mb-4 sm:mb-0">
        <button
          onClick={onToggleNav}
          className="p-2 rounded-full text-gray-600 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 mr-2"
          aria-label="Abrir navegação da Bíblia"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
        <div className="w-10 h-10 bg-gray-800 text-white flex items-center justify-center rounded-full font-bold text-lg mr-3">
          CBR
        </div>
        <h1 className="text-lg sm:text-xl font-bold text-gray-800 text-center sm:text-left">
          {isMobile ? 'Assistente Bíblico' : 'Assistente Virtual Bíblico'}
        </h1>
      </div>
      <div className="flex items-center space-x-2 sm:space-x-4">
        <UserCounter />
        {!isMobile && <ModeSelector currentMode={currentMode} onModeChange={onModeChange} isMobile={isMobile} />}

        {!isDesktopLayout && (
            <button
            onClick={onToggleBookmarks}
            className="p-2 rounded-full text-gray-600 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            aria-label="Abrir versículos salvos"
            >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
            </button>
        )}

        <div className="relative" ref={settingsRef}>
          <button
            onClick={() => setIsSettingsOpen(!isSettingsOpen)}
            className="p-2 rounded-full text-gray-600 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            aria-label="Abrir configurações"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066 2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          </button>

          {isSettingsOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 z-20 border border-gray-200">
              <div className="px-4 py-2 flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">Tamanho da Fonte</span>
                 <button 
                   onClick={cycleFontSize} 
                   className="px-3 py-1 border border-gray-300 rounded-md text-gray-700 text-sm hover:bg-gray-100"
                   title="Alternar entre os tamanhos de fonte pequeno, normal e grande"
                 >
                    {fontSize === 'text-sm' ? 'Pequeno' : fontSize === 'text-base' ? 'Normal' : 'Grande'}
                </button>
              </div>

              {isMobile && (
                 <>
                    <div className="border-t border-gray-200 my-1"></div>
                    <div className="px-4 py-2">
                        <ModeSelector currentMode={currentMode} onModeChange={onModeChange} isMobile={isMobile} />
                    </div>
                 </>
              )}

              <div className="border-t border-gray-200 my-1"></div>
              <button
                onClick={onLogout}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 focus:outline-none"
              >
                Sair (Logout)
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;