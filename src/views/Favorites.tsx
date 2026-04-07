import React from 'react';
import { NoteCard } from '../components/NoteCard';
import { MOCK_NOTES } from '../constants';
import { Note } from '../types';
import { motion } from 'motion/react';

interface FavoritesProps {
  onNoteClick: (note: Note) => void;
}

export const Favorites: React.FC<FavoritesProps> = ({ onNoteClick }) => {
  const starredNotes = MOCK_NOTES.filter(n => n.isStarred);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      className="max-w-6xl mx-auto px-6 md:px-12 py-12 pb-32"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter text-on-surface mb-4">Favorites</h2>
          <p className="text-lg text-on-surface-variant leading-relaxed max-w-lg">
            A curated collection of your most cherished thoughts, sketches, and inspirations.
          </p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-3 bg-surface-container-high text-on-surface-variant rounded-full text-sm font-medium transition-opacity hover:opacity-80">
            Export All
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {starredNotes.map((note) => (
          <NoteCard key={note.id} note={note} onClick={onNoteClick} />
        ))}
      </div>
    </motion.div>
  );
};
