import React from 'react';
import { Note } from '../types';
import { Star, Clock, Folder, Tag } from 'lucide-react';
import { motion } from 'motion/react';

interface NoteCardProps {
  note: Note;
  onClick: (note: Note) => void;
}

export const NoteCard: React.FC<NoteCardProps> = ({ note, onClick }) => {
  const isFeatured = note.type === 'featured';
  const isVisual = note.type === 'visual';

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={() => onClick(note)}
      className={`
        cursor-pointer transition-all duration-300 rounded-xl overflow-hidden
        ${isFeatured ? 'md:col-span-2 lg:row-span-2 bg-surface-container-lowest p-8' : 'bg-surface-container-low p-6'}
        ${isVisual ? 'p-0' : ''}
        group
      `}
    >
      {isVisual && note.imageUrl && (
        <div className="h-32 bg-surface-container-highest overflow-hidden">
          <img 
            src={note.imageUrl} 
            alt={note.title} 
            className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
        </div>
      )}

      <div className={isVisual ? 'p-6' : ''}>
        <div className="flex justify-between items-start mb-4">
          <div className="flex gap-2">
            {note.isStarred && (
              <Star size={14} className="text-primary fill-primary" />
            )}
            {note.isDraft && (
              <span className="text-[10px] font-bold tracking-widest uppercase text-outline">Draft</span>
            )}
            {!note.isStarred && !note.isDraft && isFeatured && (
               <span className="text-xs font-bold tracking-widest text-primary uppercase bg-primary-container/30 px-3 py-1 rounded-full">Starred</span>
            )}
          </div>
          <span className="text-[10px] text-outline font-medium uppercase">{note.date}</span>
        </div>

        <h3 className={`font-bold tracking-tight text-on-surface mb-3 ${isFeatured ? 'text-2xl leading-tight' : 'text-lg'}`}>
          {note.title}
        </h3>

        <p className={`text-on-surface-variant leading-relaxed line-clamp-3 mb-4 ${isFeatured ? 'text-lg line-clamp-6' : 'text-sm'}`}>
          {note.content}
        </p>

        <div className="flex items-center gap-4 pt-4 border-t border-surface-container-high">
          {note.category && (
            <div className="flex items-center gap-1.5">
              <Tag size={12} className="text-primary" />
              <span className="text-[10px] font-semibold text-primary uppercase tracking-wider">{note.category}</span>
            </div>
          )}
          {note.readTime && (
            <div className="flex items-center gap-1.5">
              <Clock size={12} className="text-outline" />
              <span className="text-[10px] font-medium text-outline uppercase tracking-wider">{note.readTime}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
