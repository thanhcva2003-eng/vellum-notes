/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ViewType, Note } from './types';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { BottomNav } from './components/BottomNav';
import { NotesList } from './views/NotesList';
import { NoteEditor } from './views/NoteEditor';
import { Folders } from './views/Folders';
import { Favorites } from './views/Favorites';
import { Plus } from 'lucide-react';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('list');
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  const handleNoteClick = (note: Note) => {
    setSelectedNote(note);
    setCurrentView('editor');
  };

  const handleCreateNote = () => {
    setSelectedNote(null);
    setCurrentView('editor');
  };

  const renderView = () => {
    switch (currentView) {
      case 'list':
        return <NotesList onNoteClick={handleNoteClick} />;
      case 'editor':
        return <NoteEditor note={selectedNote} onBack={() => setCurrentView('list')} />;
      case 'folders':
        return <Folders />;
      case 'favorites':
        return <Favorites onNoteClick={handleNoteClick} />;
      default:
        return <NotesList onNoteClick={handleNoteClick} />;
    }
  };

  const getTitle = () => {
    switch (currentView) {
      case 'list': return 'Notes';
      case 'folders': return 'Folders';
      case 'favorites': return 'Favorites';
      default: return 'Notes';
    }
  };

  return (
    <div className="min-h-screen linen-texture">
      {currentView !== 'editor' && (
        <>
          <Sidebar activeView={currentView} onViewChange={setCurrentView} />
          <div className="md:ml-20">
            <Navbar title={getTitle()} />
            <main>
              <AnimatePresence mode="wait">
                {renderView()}
              </AnimatePresence>
            </main>
          </div>
          
          <BottomNav activeView={currentView} onViewChange={setCurrentView} />
          
          <button 
            onClick={handleCreateNote}
            className="fixed bottom-24 right-6 md:bottom-10 md:right-10 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary text-on-primary shadow-2xl flex items-center justify-center transition-transform hover:scale-110 active:scale-95 z-50"
          >
            <Plus size={32} />
          </button>
        </>
      )}

      {currentView === 'editor' && (
        <AnimatePresence mode="wait">
          {renderView()}
        </AnimatePresence>
      )}
    </div>
  );
}
