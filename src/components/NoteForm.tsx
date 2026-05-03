import React, { useState, useEffect } from 'react';
import type { Note } from '../types';

interface NoteFormProps {
  onSubmit: (title: string, content: string) => Promise<void>;
  editingNote: Note | null;
  onCancelEdit: () => void;
}

const NoteForm: React.FC<NoteFormProps> = ({ onSubmit, editingNote, onCancelEdit }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [editingNote]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await onSubmit(title, content);
    setTitle('');
    setContent('');
    setIsLoading(false);
  };

  const inputStyle = {
    width: '100%', padding: '0.875rem', borderRadius: '8px',
    backgroundColor: '#1e293b', border: '1px solid #334155',
    color: '#f8fafc', outline: 'none', boxSizing: 'border-box' as const,
    marginBottom: '1rem', fontFamily: 'inherit'
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
      <h2 style={{ color: '#f8fafc', marginTop: 0, marginBottom: '1.5rem', fontSize: '1.5rem' }}>
        {editingNote ? '✏️ Edit Catatan' : '+ Buat Catatan'}
      </h2>
      
      <label style={{ fontSize: '0.875rem', color: '#94a3b8', marginBottom: '0.5rem' }}>Judul</label>
      <input 
        required placeholder="Meeting arsitektur..."
        value={title} onChange={(e) => setTitle(e.target.value)} 
        style={inputStyle}
      />

      <label style={{ fontSize: '0.875rem', color: '#94a3b8', marginBottom: '0.5rem' }}>Deskripsi</label>
      <textarea 
        required placeholder="Bahas diagram dan modul..."
        value={content} onChange={(e) => setContent(e.target.value)} 
        style={{ ...inputStyle, minHeight: '120px', resize: 'vertical' }}
      />

      <div style={{ display: 'flex', gap: '10px', marginTop: '1rem' }}>
        <button 
          type="submit" disabled={isLoading}
          style={{
            flex: 1, padding: '1rem', backgroundColor: isLoading ? '#3b82f680' : '#3b82f6',
            color: 'white', border: 'none', borderRadius: '8px',
            fontWeight: 'bold', cursor: isLoading ? 'wait' : 'pointer', transition: 'background-color 0.2s'
          }}
        >
          {isLoading ? 'Menyimpan...' : (editingNote ? 'Update Catatan' : 'Simpan Catatan')}
        </button>
        
        {editingNote && (
          <button 
            type="button" onClick={onCancelEdit}
            style={{
              padding: '1rem', backgroundColor: '#475569', color: 'white', border: 'none',
              borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', transition: 'background-color 0.2s'
            }}
          >
            Batal
          </button>
        )}
      </div>
    </form>
  );
};

export default NoteForm;