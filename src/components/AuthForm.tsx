import React, { useState } from 'react';
import axios from 'axios';

interface AuthFormProps {
  onLoginSuccess: (token: string) => void;
  apiUrl: string;
}

const AuthForm: React.FC<AuthFormProps> = ({ onLoginSuccess, apiUrl }) => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  
  const [identifier, setIdentifier] = useState(''); 
  const [username, setUsername] = useState(''); 
  const [email, setEmail] = useState(''); 
  const [password, setPassword] = useState('');
  
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const baseUrl = apiUrl.replace('/notes', '');
      let payload;
      let endpoint;

      if (isLoginMode) {
        endpoint = '/auth/login';
        payload = { identifier, password };
      } else {
        endpoint = '/auth/register';
        payload = { username, email, password };
      }
      
      const response = await axios.post(`${baseUrl}${endpoint}`, payload);
      
      if (isLoginMode) {
        onLoginSuccess(response.data.token);
      } else {
        setIsLoginMode(true);
        setError('Registrasi berhasil! Silakan login.');
        setIdentifier(username); 
        setPassword('');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Terjadi kesalahan pada server');
    } finally {
      setIsLoading(false);
    }
  };

  const inputStyle = {
    width: '100%', padding: '0.875rem', borderRadius: '8px',
    backgroundColor: '#0f172a', border: '1px solid #334155',
    color: '#f8fafc', outline: 'none', boxSizing: 'border-box' as const,
    marginBottom: '1rem', fontFamily: 'inherit'
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#020617' }}>
      <div
      key={isLoginMode ? 'login' : 'register'} 
      className="animate-fade-scale" style={{ backgroundColor: '#1e293b', padding: '2.5rem', borderRadius: '16px', width: '100%', maxWidth: '400px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)' }}>
        <h2 style={{ color: '#f8fafc', textAlign: 'center', marginBottom: '2rem', fontSize: '1.8rem' }}>
          <span style={{ color: '#3b82f6' }}></span> RikuuNotes
        </h2>
        
        <h3 style={{ color: '#cbd5e1', marginBottom: '1.5rem', textAlign: 'center' }}>
          {isLoginMode ? 'Masuk ke Akun Anda' : 'Buat Akun Baru'}
        </h3>

        {error && (
          <div style={{ padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', backgroundColor: error.includes('berhasil') ? '#05966920' : '#ef444420', color: error.includes('berhasil') ? '#10b981' : '#ef4444', textAlign: 'center', fontSize: '0.9rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {isLoginMode ? (
            <input required type="text" placeholder="Username atau Email" value={identifier} onChange={(e) => setIdentifier(e.target.value)} style={inputStyle} />
          ) : (
            <>
              <input required type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} style={inputStyle} />
              <input required type="email" placeholder="Alamat Email (misal: aku@gmail.com)" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
            </>
          )}
          
          <input required type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={inputStyle} />
          
          <button type="submit" disabled={isLoading} style={{ width: '100%', padding: '1rem', backgroundColor: isLoading ? '#3b82f680' : '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: isLoading ? 'wait' : 'pointer', marginTop: '1rem', transition: 'background-color 0.2s' }}>
            {isLoading ? 'Memproses...' : (isLoginMode ? 'Login' : 'Daftar')}
          </button>
        </form>

        <p style={{ color: '#94a3b8', textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem' }}>
          {isLoginMode ? 'Belum punya akun? ' : 'Sudah punya akun? '}
          <span onClick={() => { setIsLoginMode(!isLoginMode); setError(''); }} style={{ color: '#3b82f6', cursor: 'pointer', fontWeight: 'bold' }}>
            {isLoginMode ? 'Daftar di sini' : 'Login di sini'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default AuthForm;