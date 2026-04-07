import React from 'react';
import { Menu, Search } from 'lucide-react';

interface NavbarProps {
  title: string;
  onMenuClick?: () => void;
  showSearch?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ title, onMenuClick, showSearch = true }) => {
  return (
    <header className="sticky top-0 z-50 glass px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="p-2 hover:bg-surface-container-high rounded-full transition-colors text-primary"
        >
          <Menu size={24} />
        </button>
        <h1 className="text-xl font-bold tracking-tighter">{title}</h1>
      </div>
      
      <div className="flex items-center gap-3">
        {showSearch && (
          <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors text-on-surface-variant">
            <Search size={20} />
          </button>
        )}
        <div className="w-8 h-8 rounded-full bg-secondary-container overflow-hidden border border-primary-container/20">
          <img 
            src="https://picsum.photos/seed/user/100/100" 
            alt="User" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </header>
  );
};
