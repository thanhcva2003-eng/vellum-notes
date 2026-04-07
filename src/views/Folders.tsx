import React from 'react';
import { MOCK_FOLDERS } from '../constants';
import { Briefcase, User, Lightbulb, Plane, Search, Folder as FolderIcon, MoreVertical } from 'lucide-react';
import { motion } from 'motion/react';

const ICON_MAP: Record<string, any> = {
  Briefcase,
  User,
  Lightbulb,
  Plane
};

export const Folders: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-6xl mx-auto px-6 pt-8 pb-32"
    >
      <div className="mb-12">
        <p className="text-xs font-bold tracking-widest text-primary uppercase mb-2">Organization</p>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-on-surface">Folders</h2>
      </div>

      {/* Main Folders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MOCK_FOLDERS.map((folder) => {
          const Icon = ICON_MAP[folder.icon] || FolderIcon;
          return (
            <div 
              key={folder.id}
              className="bg-surface-container-low p-8 rounded-xl hover:translate-x-1 transition-transform group cursor-pointer"
            >
              <div className="flex flex-col h-full justify-between gap-12">
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-surface-container-lowest rounded-full text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                    <Icon size={24} />
                  </div>
                  <span className="text-sm font-medium text-outline">{folder.noteCount} Notes</span>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-on-surface">{folder.name}</h3>
                  <p className="text-sm text-on-surface-variant mt-1">{folder.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Folders */}
      <section className="mt-20">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold tracking-tight">Recent Folders</h3>
          <button className="text-primary font-semibold text-sm hover:underline">View All</button>
        </div>
        <div className="space-y-4">
          {[
            { name: 'Product Roadmap 2024', time: '2 hours ago', count: 18 },
            { name: 'Kitchen Renovation', time: 'Yesterday', count: 9 }
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-5 bg-surface-container-lowest rounded-xl hover:bg-surface-container-low transition-colors group cursor-pointer">
              <div className="flex items-center gap-4">
                <FolderIcon size={20} className="text-outline group-hover:text-primary transition-colors" />
                <div>
                  <p className="font-semibold text-on-surface">{item.name}</p>
                  <p className="text-xs text-outline">Modified {item.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-sm text-outline-variant font-medium">{item.count} items</span>
                <MoreVertical size={20} className="text-outline-variant" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="mt-24 rounded-3xl bg-surface-container-low p-12 text-center overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-64 h-64 bg-primary blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary blur-3xl translate-x-1/3 translate-y-1/3"></div>
        </div>
        <div className="relative z-10">
          <h4 className="text-3xl font-bold tracking-tight text-on-surface mb-4">Curate your thoughts</h4>
          <p className="text-on-surface-variant max-w-lg mx-auto mb-8">Folders help you maintain focus. Create a new space for your next big project or quiet reflection.</p>
          <button className="bg-primary text-on-primary px-8 py-4 rounded-full font-semibold shadow-2xl shadow-primary/20 hover:scale-105 transition-transform">
            Create New Folder
          </button>
        </div>
      </section>
    </motion.div>
  );
};
