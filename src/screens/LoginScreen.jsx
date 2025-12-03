// web-app/src/screens/LoginScreen.jsx

import React, { useState } from 'react';
import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword 
} from 'firebase/auth';
import { auth } from '../services/firebaseConfig';
import { useNavigate } from 'react-router-dom';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      if (isRegistering) {
        await createUserWithEmailAndPassword(auth, email, password);
        alert("Pendaftaran berhasil! Silakan masuk.");
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        navigate('/'); // Pindah ke halaman utama
      }
    } catch (error) {
      alert(`Error: ${error.message}`);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '50px auto', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>ADLU - {isRegistering ? 'Daftar' : 'Masuk'}</h2>
      <form onSubmit={handleAuth}>
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
          style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
          style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
        <button type="submit" style={{ width: '100%', padding: '10px', marginBottom: '10px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          {isRegistering ? "Daftar Akun Baru" : "Masuk"}
        </button>
      </form>
      <button onClick={() => setIsRegistering(!isRegistering)} style={{ width: '100%', padding: '10px', background: 'transparent', color: '#007bff', border: 'none', cursor: 'pointer' }}>
        {isRegistering ? "Sudah punya akun? Masuk" : "Belum punya akun? Daftar"}
      </button>
    </div>
  );
};

export default LoginScreen;