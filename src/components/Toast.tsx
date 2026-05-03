import React from 'react';

interface ToastProps {
  message: string | null;
}

const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div style={{
      position: 'fixed', bottom: '30px', right: '30px',
      backgroundColor: message.includes('❌') ? '#ef4444' : '#10b981',
      color: 'white', padding: '1rem 2rem', borderRadius: '12px',
      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)',
      fontWeight: '600', zIndex: 1000, 
      animation: 'slideIn 0.3s ease-out forwards'
    }}>
      {message}
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default Toast;