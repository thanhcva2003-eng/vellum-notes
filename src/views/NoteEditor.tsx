import React from 'react';
import { Note } from '../types';
import { ArrowLeft, Star, MoreVertical, Bold, Italic, List, Image as ImageIcon, Link as LinkIcon, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface NoteEditorProps {
  note: Note | null;
  onBack: () => void;
}

export const NoteEditor: React.FC<NoteEditorProps> = ({ note, onBack }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="min-h-screen bg-surface"
    >
      {/* Editor Header */}
      <header className="sticky top-0 z-50 glass px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-surface-container-high rounded-full transition-colors text-primary"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-semibold tracking-tight">Notes</h1>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors text-outline">
            <Star size={20} fill={note?.isStarred ? 'currentColor' : 'none'} className={note?.isStarred ? 'text-primary' : ''} />
          </button>
          <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors text-outline">
            <MoreVertical size={20} />
          </button>
          <div className="w-8 h-8 rounded-full overflow-hidden ml-2 ring-2 ring-surface-container-high">
            <img src="https://picsum.photos/seed/user/100/100" alt="User" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </header>

      {/* Editor Content */}
      <main className="max-w-3xl mx-auto py-12 px-6 lg:px-0">
        <div className="flex flex-col gap-8">
          {/* Metadata */}
          <div className="flex items-center gap-4 text-outline mb-2">
            <span className="text-[10px] uppercase tracking-widest font-medium">{note?.date || 'OCTOBER 24, 2023'}</span>
            <span className="w-1 h-1 bg-outline-variant rounded-full"></span>
            <span className="text-[10px] uppercase tracking-widest font-medium">{note?.readTime || '4 MIN READ'}</span>
          </div>

          {/* Title */}
          <input 
            type="text" 
            defaultValue={note?.title || ''}
            placeholder="Note Title"
            className="w-full bg-transparent border-none focus:ring-0 text-4xl lg:text-5xl font-bold tracking-tight text-on-surface placeholder:text-outline/40 p-0 leading-tight"
          />

          {/* Body */}
          <textarea 
            defaultValue={note?.content || ''}
            placeholder="Start writing your thoughts here..."
            className="w-full min-h-[500px] bg-transparent border-none focus:ring-0 text-lg lg:text-xl leading-relaxed text-on-surface-variant placeholder:text-outline/40 p-0 resize-none"
          />
        </div>
      </main>

      {/* Floating Toolbar */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50">
        <nav className="glass rounded-full px-6 py-3 flex items-center gap-6 shadow-2xl">
          <button className="text-on-surface-variant hover:text-primary transition-colors">
            <Bold size={20} />
          </button>
          <button className="text-on-surface-variant hover:text-primary transition-colors">
            <Italic size={20} />
          </button>
          <button className="text-on-surface-variant hover:text-primary transition-colors">
            <List size={20} />
          </button>
          <div className="w-px h-6 bg-outline-variant/30"></div>
          <button className="text-on-surface-variant hover:text-primary transition-colors">
            <ImageIcon size={20} />
          </button>
          <button className="text-on-surface-variant hover:text-primary transition-colors">
            <LinkIcon size={20} />
          </button>
          <div className="w-px h-6 bg-outline-variant/30"></div>
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
          >
            <Check size={20} />
          </button>
        </nav>
      </div>

      {/* Background Gradients */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary-container/20 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] rounded-full bg-secondary-container/10 blur-[100px]"></div>
      </div>
    </motion.div>
  );
};
