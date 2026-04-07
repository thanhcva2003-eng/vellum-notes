import React from 'react';
import { NoteCard } from '../components/NoteCard';
import { MOCK_NOTES } from '../constants';
import { Note, ViewType } from '../types';
import { Search, SlidersHorizontal, LayoutGrid } from 'lucide-react';
import { motion } from 'motion/react';

interface NotesListProps {
  onNoteClick: (note: Note) => void;
}

export const NotesList: React.FC<NotesListProps> = ({ onNoteClick }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-5xl mx-auto px-6 pt-8 pb-32"
    >
      {/* Search Section */}
      <section className="mb-12">
        <div className="relative group">
          <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
            <Search size={20} className="text-outline" />
          </div>
          <input 
            type="text" 
            placeholder="Search your thoughts..."
            className="w-full bg-surface-container-low border-none rounded-full py-4 pl-14 pr-6 focus:ring-2 focus:ring-primary-container focus:bg-surface-container-lowest transition-all text-lg placeholder-outline/60 shadow-sm"
          />
        </div>
      </section>

      {/* Header */}
      <div className="flex items-baseline justify-between mb-8 px-2">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tighter text-on-surface mb-1">All Notes</h2>
          <p className="text-sm text-outline font-medium tracking-wide uppercase">124 TOTAL ENTRIES</p>
        </div>
        <div className="flex gap-2">
          <button className="p-2 rounded-full hover:bg-surface-container-high transition-colors text-outline">
            <SlidersHorizontal size={20} />
          </button>
          <button className="p-2 rounded-full hover:bg-surface-container-high transition-colors text-outline">
            <LayoutGrid size={20} />
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_NOTES.slice(0, 5).map((note) => (
          <NoteCard key={note.id} note={note} onClick={onNoteClick} />
        ))}
      </div>
    </motion.div>
  );
};
