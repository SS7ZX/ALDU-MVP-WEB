// web-app/src/App.jsx

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { auth } from './services/firebaseConfig';
import { onAuthStateChanged } from 'firebase/auth';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';

// Komponen Pembungkus untuk Halaman yang Membutuhkan Login
const PrivateRoute = ({ children }) => {
  const user = auth.currentUser;
  return user ? children : <Navigate to="/login" />;
};

function App() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Listener untuk perubahan status login
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px', fontSize: '20px' }}>Memuat Aplikasi...</div>;
  }

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginScreen />} />
        
        {/* Rute Utama (Membutuhkan Login) */}
        <Route 
          path="/" 
          element={
            <PrivateRoute>
              <HomeScreen />
            </PrivateRoute>
          } 
        />
        
      </Routes>
    </Router>
  );
}

export default App;