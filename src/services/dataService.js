// web-app/src/services/dataService.js

import { db } from './firebaseConfig';
import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  setDoc, 
  updateDoc 
} from 'firebase/firestore';

const USERS_COLLECTION = 'users';
const MATERIALS_COLLECTION = 'materials';

// Mendapatkan data profil pengguna
export const getUserProfile = async (userId) => {
  const userRef = doc(db, USERS_COLLECTION, userId);
  const userSnap = await getDoc(userRef);

  if (userSnap.exists()) {
    return userSnap.data();
  } else {
    // Membuat data awal jika user baru
    const initialData = { 
      level: 'dasar', 
      progress: 0, 
      isPremium: false 
    };
    await setDoc(userRef, initialData);
    return initialData;
  }
};

// Mendapatkan materi yang sesuai dengan level pengguna (Logika Adaptif)
export const getAdaptiveMaterials = async (userLevel) => {
  const materialsRef = collection(db, MATERIALS_COLLECTION);
  
  // Kueri: filter materi berdasarkan level yang sama dengan user
  const q = query(materialsRef, where('level', '==', userLevel));
  
  const querySnapshot = await getDocs(q);
  
  const materialsList = querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));

  return materialsList;
};
// Tambahkan fungsi lain (updateUserProfile, dll.) jika diperlukan.