import React from 'react';
import { FileText, Star, Folder as FolderIcon, Settings } from 'lucide-react';
import { ViewType } from '../types';

interface BottomNavProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeView, onViewChange }) => {
  const navItems = [
    { id: 'list', icon: FileText, label: 'Notes' },
    { id: 'favorites', icon: Star, label: 'Starred' },
    { id: 'folders', icon: FolderIcon, label: 'Folders' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full glass px-8 py-3 flex justify-around items-center z-50 rounded-t-3xl shadow-2xl">
      {navItems.map((item) => {
        const isActive = activeView === item.id;
        const Icon = item.icon;
        
        return (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as ViewType)}
            className={`p-3 rounded-full transition-all duration-300 ${
              isActive 
                ? 'bg-primary-container text-primary scale-110' 
                : 'text-outline hover:text-on-surface'
            }`}
          >
            <Icon size={24} fill={isActive ? 'currentColor' : 'none'} />
          </button>
        );
      })}
    </nav>
  );
};
