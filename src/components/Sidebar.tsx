import React from 'react';
import { FileText, Star, Folder as FolderIcon, Settings, Archive, Edit3 } from 'lucide-react';
import { ViewType } from '../types';

interface SidebarProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange }) => {
  const navItems = [
    { id: 'list', icon: FileText, label: 'All Notes' },
    { id: 'favorites', icon: Star, label: 'Starred' },
    { id: 'folders', icon: FolderIcon, label: 'Folders' },
  ];

  const bottomItems = [
    { id: 'archive', icon: Archive, label: 'Archive' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-full w-20 flex-col items-center py-10 gap-8 bg-surface-container-low z-40">
      <div className="text-primary mb-8">
        <Edit3 size={32} />
      </div>

      <div className="flex flex-col gap-4">
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          const Icon = item.icon;
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id as ViewType)}
              title={item.label}
              className={`p-3 rounded-xl transition-all duration-300 ${
                isActive 
                  ? 'bg-primary-container text-primary' 
                  : 'text-outline hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              <Icon size={24} fill={isActive ? 'currentColor' : 'none'} />
            </button>
          );
        })}
      </div>

      <div className="mt-auto flex flex-col gap-4">
        {bottomItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              title={item.label}
              className="p-3 rounded-xl text-outline hover:bg-surface-container-high hover:text-on-surface transition-all duration-300"
            >
              <Icon size={24} />
            </button>
          );
        })}
      </div>
    </aside>
  );
};
