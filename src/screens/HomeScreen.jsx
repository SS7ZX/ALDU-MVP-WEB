// web-app/src/screens/HomeScreen.jsx

import React, { useState, useEffect } from 'react';
import { getAdaptiveMaterials, getUserProfile } from '../services/dataService';
import { auth } from '../services/firebaseConfig';
import { signOut } from 'firebase/auth';

const HomeScreen = () => {
  const [loading, setLoading] = useState(true);
  const [materials, setMaterials] = useState([]);
  const [userLevel, setUserLevel] = useState('Memuat...');
  const userName = auth.currentUser?.email?.split('@')[0] || 'Pengguna';

  useEffect(() => {
    fetchUserDataAndMaterials();
  }, []);

  const fetchUserDataAndMaterials = async () => {
    if (!auth.currentUser) return;

    try {
      const profile = await getUserProfile(auth.currentUser.uid);
      const level = profile.level || 'dasar';
      setUserLevel(level.toUpperCase());

      const recommendedMaterials = await getAdaptiveMaterials(level);
      setMaterials(recommendedMaterials);
      
    } catch (error) {
      console.error("Gagal memuat data:", error);
      alert("Gagal memuat data: Pastikan data materi di Firestore sudah benar.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      alert(`Gagal Logout: ${error.message}`);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Memuat rekomendasi adaptif...</div>;
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: '15px', marginBottom: '20px' }}>
        <h1>ADLU Dashboard</h1>
        <button onClick={handleLogout} style={{ background: '#dc3545', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '4px', cursor: 'pointer' }}>
          Keluar
        </button>
      </header>

      <h2>Halo, {userName}! 👋</h2>
      <h3>Level Belajar Anda Saat Ini: **{userLevel}**</h3>
      
      <h3 style={{ marginTop: '30px' }}>Rekomendasi Materi 📘</h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '20px' }}>
        {materials.length === 0 ? (
          <p>Tidak ada materi yang sesuai dengan level {userLevel} saat ini. Pastikan Anda sudah mengisi data di Firestore.</p>
        ) : (
          materials.map(item => (
            <div key={item.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', backgroundColor: 'white' }}>
              <h4>{item.title}</h4>
              <p style={{ color: '#666' }}>Tingkat: {item.level.toUpperCase()}</p>
              <a href="#" style={{ color: '#007bff' }}>Mulai Belajar &gt;&gt;</a> {/* Perbaikan >> */}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HomeScreen;