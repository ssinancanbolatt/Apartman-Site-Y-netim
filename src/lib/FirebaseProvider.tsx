import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, db, onAuthStateChanged, User, collection, getDocs, setDoc, doc, getDoc, serverTimestamp, OperationType, handleFirestoreError } from './firebase';

interface FirebaseContextType {
  user: User | null;
  loading: boolean;
  isAuthReady: boolean;
}

const FirebaseContext = createContext<FirebaseContextType | undefined>(undefined);

export const FirebaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        // Ensure user document exists in Firestore
        try {
          const userRef = doc(db, 'users', user.uid);
          const userSnap = await getDoc(userRef);
          
          if (!userSnap.exists()) {
            const isDefaultAdmin = user.email === 'canbolatf7@gmail.com';
            await setDoc(userRef, {
              uid: user.uid,
              email: user.email,
              role: isDefaultAdmin ? 'admin' : 'manager',
              createdAt: serverTimestamp()
            });
          }
        } catch (error) {
          console.error("Error ensuring user document:", error);
        }
      }
      setLoading(false);
      setIsAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const checkAndSeed = async () => {
      if (isAuthReady && user) {
        try {
          const snapshot = await getDocs(collection(db, 'apartments'));
          if (snapshot.empty) {
            console.log('Database empty, seeding...');
            await seedDatabase();
          }
        } catch (e) {
          console.error("Auto-seed check failed:", e);
        }
      }
    };
    checkAndSeed();
  }, [isAuthReady, user]);

  return (
    <FirebaseContext.Provider value={{ user, loading, isAuthReady }}>
      {children}
    </FirebaseContext.Provider>
  );
};

export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
};

// Seed data function
export const seedDatabase = async () => {
  const apartments = [
    { id: '1', unit: 'A-102', type: '3+1 Premium', location: 'Level 2, North Wing', status: 'Occupied', resident: 'Alexander Wright', leaseEnd: 'Dec 12, 2024' },
    { id: '2', unit: 'B-405', type: '2+1 Standard', location: 'Level 4, South Wing', status: 'Occupied', resident: 'Elena Rossi', leaseEnd: 'Oct 15, 2023', aiInsight: 'TAHMİNİ BOŞALMA', probability: '94%' },
    { id: '3', unit: 'C-201', type: 'Penthouse', location: 'Top Level, Panoramic', status: 'Vacant' },
    { id: '4', unit: 'A-502', type: '1+1 Compact', location: 'Level 5, East Wing', status: 'For Rent', price: '2.400 ₺ / ay', applicants: 8 },
    { id: '5', unit: 'B-204', type: '3+1 Premium', location: 'Level 2, South Wing', status: 'Occupied', resident: 'Sophia Chen', leaseEnd: 'Mar 22, 2025' },
    { id: '6', unit: 'A-601', type: 'Penthouse', location: 'Top Level, Panoramic', status: 'Occupied', resident: 'Marcus Thorne', leaseEnd: 'Nov 02, 2023', aiInsight: 'TAHMİNİ BOŞALMA', probability: '81%' },
    { id: '7', unit: 'C-104', type: '2+1 Standard', location: 'Level 1, Garden View', status: 'Occupied', resident: 'Julia Mendez', leaseEnd: 'Jun 15, 2025' },
    { id: '8', unit: 'B-303', type: '2+1 Standard', location: 'Level 3, West Wing', status: 'Vacant' }
  ];

  const payments = [
    { id: '402-A', unitId: 'A-402', resident: 'James Richards', month: 'Mart', amount: '₺2,400', status: 'Paid', date: '02 Mart 2025', initials: 'JR' },
    { id: '105-C', unitId: 'C-105', resident: 'Sarah Jenkins', month: 'Mart', amount: '₺1,850', status: 'Overdue', date: '—', img: 'https://picsum.photos/seed/sarah/32/32' },
    { id: '208-B', unitId: 'B-208', resident: 'Marcus Lee', month: 'Mart', amount: '₺3,100', status: 'Partial', date: '05 Mart 2025', initials: 'ML' },
    { id: '512-E', unitId: 'E-512', resident: 'David Chen', month: 'Mart', amount: '₺2,250', status: 'Unpaid', date: '—', img: 'https://picsum.photos/seed/david/32/32' },
    { id: '303-F', unitId: 'F-303', resident: 'Elena Moretti', month: 'Mart', amount: '₺4,500', status: 'Paid', date: '01 Mart 2025', initials: 'EM' },
    { id: 'A-102-JAN', unitId: 'A-102', resident: 'Alexander Wright', month: 'Ocak', amount: '₺12.450', status: 'Paid', date: '05 Ocak 2025', initials: 'AW' },
    { id: 'B-405-JAN', unitId: 'B-405', resident: 'Elena Rossi', month: 'Ocak', amount: '₺10.120', status: 'Paid', date: '08 Ocak 2025', initials: 'ER' },
    { id: 'C-201-JAN', unitId: 'C-201', resident: 'Vacant', month: 'Ocak', amount: '₺8.900', status: 'Paid', date: '10 Ocak 2025', initials: 'V' }
  ];

  try {
    for (const apt of apartments) {
      await setDoc(doc(db, 'apartments', apt.id), apt);
    }
    for (const pay of payments) {
      await setDoc(doc(db, 'payments', pay.id), pay);
    }
    console.log('Database seeded successfully');
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'seed');
  }
};
