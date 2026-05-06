import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Transaction, Investment } from './types';
import { auth, db, handleFirestoreError, OperationType } from './lib/firebase';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  updateProfile 
} from 'firebase/auth';
import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  collection, 
  query, 
  where, 
  orderBy, 
  limit, 
  onSnapshot, 
  serverTimestamp,
  increment,
  addDoc
} from 'firebase/firestore';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  updateBalance: (amount: number) => Promise<void>;
  transactions: Transaction[];
  addTransaction: (t: Transaction) => Promise<void>;
  invest: (planId: string, planName: string, amount: number) => Promise<void>;
  userBalance: number;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setLoading(true);
      if (firebaseUser) {
        try {
          const userRef = doc(db, 'users', firebaseUser.uid);
          const userSnap = await getDoc(userRef);

          if (!userSnap.exists()) {
             await setDoc(userRef, {
               uid: firebaseUser.uid,
               email: firebaseUser.email,
               name: firebaseUser.displayName || 'Tesla Innovator',
               balance: 1000,
               ethAddress: '',
               createdAt: serverTimestamp()
             });
          }

          // Real-time Profile
          const unsubProfile = onSnapshot(userRef, (snapshot) => {
            if (snapshot.exists()) {
              const d = snapshot.data();
              setUser(prev => ({
                id: firebaseUser.uid,
                name: d.name || 'Tesla Innovator',
                email: firebaseUser.email || '',
                wallet: { balance: d.balance || 0, ethAddress: d.ethAddress || '' },
                investments: prev?.investments || []
              }));
            }
          });

          // Real-time Investments
          const invQuery = query(collection(db, 'investments'), where('userId', '==', firebaseUser.uid));
          const unsubInv = onSnapshot(invQuery, (snapshot) => {
            const invs = snapshot.docs.map(doc => {
              const d = doc.data();
              return {
                id: doc.id,
                planId: d.planId,
                planName: d.planName,
                amount: d.amount,
                startDate: d.startDate?.toDate().toLocaleDateString() || new Date().toLocaleDateString(),
                currentValue: d.currentValue,
                dailyEarnings: d.dailyEarnings,
                status: d.status
              } as Investment;
            });
            setUser(prev => prev ? ({ ...prev, investments: invs }) : null);
          });

          // Real-time Transactions
          const txQuery = query(
            collection(db, 'transactions'),
            where('userId', '==', firebaseUser.uid),
            orderBy('timestamp', 'desc'),
            limit(50)
          );
          const unsubTx = onSnapshot(txQuery, (snapshot) => {
            const txs = snapshot.docs.map(doc => {
              const d = doc.data();
              return {
                id: doc.id,
                type: d.type,
                amount: d.amount,
                date: d.timestamp?.toDate().toLocaleDateString() || new Date().toLocaleDateString(),
                status: d.status,
                method: d.method
              } as Transaction;
            });
            setTransactions(txs);
          });

          setLoading(false);
          return () => {
             unsubProfile();
             unsubInv();
             unsubTx();
          };
        } catch (error) {
          console.error("Error setting up subscriptions:", error);
          setLoading(false);
        }
      } else {
        setUser(null);
        setTransactions([]);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const signup = async (email: string, password: string, name: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;
    await updateProfile(firebaseUser, { displayName: name });
    await setDoc(doc(db, 'users', firebaseUser.uid), {
      uid: firebaseUser.uid,
      email: email,
      name: name,
      balance: 1000.0,
      ethAddress: '',
      createdAt: serverTimestamp()
    });
  };

  const logout = async () => {
    await signOut(auth);
  };

  const updateBalance = async (amount: number) => {
    if (!user) return;
    const userRef = doc(db, 'users', user.id);
    await updateDoc(userRef, {
      balance: increment(amount)
    });
  };

  const addTransaction = async (t: Transaction) => {
    if (!user) return;
    await addDoc(collection(db, 'transactions'), {
      userId: user.id,
      type: t.type,
      amount: t.amount,
      status: t.status,
      method: t.method || 'System',
      timestamp: serverTimestamp()
    });
  };

  const invest = async (planId: string, planName: string, amount: number) => {
    if (!user || user.wallet.balance < amount) throw new Error("Insufficient balance");
    
    // Deduct balance
    await updateBalance(-amount);
    
    // Create investment
    await addDoc(collection(db, 'investments'), {
      userId: user.id,
      planId,
      planName,
      amount,
      startDate: serverTimestamp(),
      currentValue: amount,
      dailyEarnings: 0,
      status: 'active'
    });

    // Log transaction
    await addTransaction({
      id: '',
      type: 'buy',
      amount: amount,
      date: '',
      status: 'completed',
      method: `Strategic Investment: ${planName}`
    });
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      signup, 
      logout, 
      updateBalance, 
      transactions, 
      addTransaction, 
      invest,
      userBalance: user?.wallet.balance || 0,
      loading 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
