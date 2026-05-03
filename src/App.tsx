import { useState, useEffect } from 'react';
import axios from 'axios';
import type { Note } from './types';
import NoteForm from './components/NoteForm';
import NoteCard from './components/NoteCard';
import Toast from './components/Toast';
import AuthForm from './components/AuthForm';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/notes';

function App() {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [notes, setNotes] = useState<Note[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  
  const [isAppLoading, setIsAppLoading] = useState(false);

  const axiosConfig = {
    headers: { Authorization: `Bearer ${token}` }
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const fetchNotes = async () => {
    if (!token) return;
    
    setIsAppLoading(true);
    
    try {
      const response = await axios.get<Note[]>(API_URL, axiosConfig);
      setNotes(response.data);
    } catch (error: any) {
      console.error('Fetch error:', error);
      if (error.response?.status === 401 || error.response?.status === 403) {
        handleLogout();
        showToast('❌ Sesi habis, silakan login kembali.');
      } else {
        showToast('❌ Gagal mengambil data server.');
      }
    } finally {
    
      setTimeout(() => {
        setIsAppLoading(false);
      }, 800);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [token]);

  const handleSubmitNote = async (title: string, content: string) => {
    try {
      if (editingNote) {
        await axios.put(`${API_URL}/${editingNote.id}`, { title, content }, axiosConfig);
        showToast('✅ Catatan berhasil diupdate!');
        setEditingNote(null);
      } else {
        await axios.post(API_URL, { title, content }, axiosConfig);
        showToast('✅ Catatan berhasil disimpan!');
      }
      const response = await axios.get<Note[]>(API_URL, axiosConfig);
      setNotes(response.data);
    } catch (error: any) {
      console.error('Error submit:', error);
      showToast(`❌ Error: ${error.response?.data?.error || error.message}`);
    }
  };

  const handleDeleteNote = async (id: number) => {
    try {
      await axios.delete(`${API_URL}/${id}`, axiosConfig);
      const response = await axios.get<Note[]>(API_URL, axiosConfig);
      setNotes(response.data);
      showToast('🗑️ Catatan dihapus!');
      if (editingNote && editingNote.id === id) setEditingNote(null);
    } catch (error: any) {
      console.error('Error delete:', error);
      showToast('❌ Gagal menghapus catatan.');
    }
  };

  const handleLoginSuccess = (newToken: string) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setNotes([]);
  };

  if (!token) {
    return <AuthForm onLoginSuccess={handleLoginSuccess} apiUrl={API_URL} />;
  }

  if (isAppLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#020617', flexDirection: 'column', gap: '1.5rem' }}>
        <h1 className="animate-pulse-glow" style={{ color: '#3b82f6', fontSize: '3rem', margin: 0 }}></h1>
        <p className="animate-pulse-glow" style={{ color: '#cbd5e1', fontSize: '1.2rem', fontWeight: 'bold', letterSpacing: '2px' }}>
          MENYIAPKAN WORKSPACE...
        </p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#0f172a', fontFamily: 'system-ui, sans-serif' }}>
      
      <div className="animate-fade-scale" style={{ width: '350px', padding: '2rem', backgroundColor: '#0f172a', borderRight: '1px solid #1e293b', display: 'flex', flexDirection: 'column' }}>
        <div style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ color: '#f8fafc', fontSize: '2rem', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: '#3b82f6' }}></span> RikuuNotes
            </h1>
          </div>
          <button onClick={handleLogout} style={{ backgroundColor: '#ef444420', color: '#ef4444', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
            Logout
          </button>
        </div>
        
        <NoteForm onSubmit={handleSubmitNote} editingNote={editingNote} onCancelEdit={() => setEditingNote(null)} />
      </div>

      <div style={{ flex: 1, padding: '2.5rem', overflowY: 'auto', backgroundColor: '#020617' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {notes.map((note, index) => (
            <div key={note.id} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <NoteCard note={note} onDelete={handleDeleteNote} onEdit={(note) => setEditingNote(note)} />
            </div>
          ))}
        </div>
        {notes.length === 0 && (
          <div className="animate-slide-up" style={{ textAlign: 'center', color: '#64748b', marginTop: '20vh', fontSize: '1.1rem' }}>
            Belum ada catatan. Mulai tulis di panel sebelah kiri.
          </div>
        )}
      </div>

      <Toast message={toastMessage} />
    </div>
  );
}

export default App;