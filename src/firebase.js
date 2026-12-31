import { initializeApp } from 'firebase/app';
import { getFirestore, collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyC0UE328BStN6QWukzOgP5AwekCUpkAfco",
  authDomain: "battle-arena-bdf4a.firebaseapp.com",
  projectId: "battle-arena-bdf4a",
  storageBucket: "battle-arena-bdf4a.firebasestorage.app",
  messagingSenderId: "592232175286"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export async function fetchLiveLeaderboard() {
  try {
    const q = query(
      collection(db, 'leaderboard'),
      where('points', '>', 0),
      orderBy('points', 'desc'),
      limit(50)
    );
    const snap = await getDocs(q);
    const entries = snap.docs.map((doc) => {
      const d = doc.data();
      return {
        id: doc.id,
        displayName: d.displayName || 'Player',
        username: d.username || '',
        points: Number(d.points) || 0,
        wins: Number(d.wins) || 0,
      };
    });
    return { data: entries, error: null };
  } catch (err) {
    return { data: [], error: 'READ_PERMISSION_PENDING' };
  }
}