import React from 'react';
import type { Note } from '../types';

interface NoteCardProps {
  note: Note;
  onDelete: (id: number) => void;
  onEdit: (note: Note) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete, onEdit }) => {
  return (
    <div style={{
      backgroundColor: '#1e293b', border: '1px solid #334155',
      borderRadius: '12px', padding: '1.5rem',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      transition: 'transform 0.2s, box-shadow 0.2s',
    }}
    onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.5)'; }}
    onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
    >
      <div>
        <h3 style={{ margin: '0 0 0.5rem 0', color: '#f8fafc', fontSize: '1.25rem' }}>{note.title}</h3>
        <p style={{ margin: '0 0 1.5rem 0', color: '#cbd5e1', lineHeight: '1.6', fontSize: '0.95rem' }}>{note.content}</p>
      </div>
      <div style={{ display: 'flex', gap: '10px', alignSelf: 'flex-end' }}>
        <button 
          onClick={() => onEdit(note)} 
          style={{
            padding: '0.5rem 1rem', backgroundColor: 'transparent',
            color: '#3b82f6', border: '1px solid #3b82f6',
            borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#3b82f6'; e.currentTarget.style.color = '#fff'; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#3b82f6'; }}
        >
          Edit
        </button>
        <button 
          onClick={() => onDelete(note.id)} 
          style={{
            padding: '0.5rem 1rem', backgroundColor: 'transparent',
            color: '#ef4444', border: '1px solid #ef4444',
            borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#ef4444'; e.currentTarget.style.color = '#fff'; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#ef4444'; }}
        >
          Hapus
        </button>
      </div>
    </div>
  );
};

export default NoteCard;