import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { 
  getAuth, 
  Auth, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInAnonymously,
  signOut,
  onAuthStateChanged,
  User 
} from 'firebase/auth';
import { 
  getFirestore, 
  Firestore, 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  deleteDoc 
} from 'firebase/firestore';
import { FilmProject, CineMatchReport } from '@/types/cinematch';

export const firebaseConfig = {
  apiKey: "AIzaSyAmGJCpjeGiJT75rKzfmRYiyfAmPX65WDQ",
  authDomain: "cinematch-36361.firebaseapp.com",
  projectId: "cinematch-36361",
  storageBucket: "cinematch-36361.firebasestorage.app",
  messagingSenderId: "104974832707",
  appId: "1:104974832707:web:61288252b5b375c15970f6",
  measurementId: "G-B0NS3G07WF"
};

let app: FirebaseApp | undefined;
let auth: Auth | undefined;
let db: Firestore | undefined;

export function getFirebaseApp(): FirebaseApp {
  if (typeof window === 'undefined') {
    // Server environment or SSR
    if (!getApps().length) {
      app = initializeApp(firebaseConfig);
    } else {
      app = getApp();
    }
    return app;
  }

  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApp();
  }
  return app;
}

export function getFirebaseAuth(): Auth {
  if (!auth) {
    const firebaseApp = getFirebaseApp();
    auth = getAuth(firebaseApp);
  }
  return auth;
}

export function getFirebaseDb(): Firestore {
  if (!db) {
    const firebaseApp = getFirebaseApp();
    db = getFirestore(firebaseApp);
  }
  return db;
}

// Authentication Helpers
export async function loginWithGoogle(): Promise<User | null> {
  try {
    const authInstance = getFirebaseAuth();
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(authInstance, provider);
    return result.user;
  } catch (error: any) {
    console.error('Google Sign-In Error:', error);
    throw error;
  }
}

export async function loginWithEmail(email: string, pass: string): Promise<User | null> {
  const authInstance = getFirebaseAuth();
  const result = await signInWithEmailAndPassword(authInstance, email, pass);
  return result.user;
}

export async function registerWithEmail(email: string, pass: string): Promise<User | null> {
  const authInstance = getFirebaseAuth();
  const result = await createUserWithEmailAndPassword(authInstance, email, pass);
  return result.user;
}

export async function loginGuest(): Promise<User | null> {
  try {
    const authInstance = getFirebaseAuth();
    const result = await signInAnonymously(authInstance);
    return result.user;
  } catch (error) {
    console.error('Guest Sign-In Error:', error);
    return null;
  }
}

export async function logoutUser(): Promise<void> {
  const authInstance = getFirebaseAuth();
  await signOut(authInstance);
}

export function subscribeToAuth(callback: (user: User | null) => void) {
  if (typeof window === 'undefined') return () => {};
  try {
    const authInstance = getFirebaseAuth();
    return onAuthStateChanged(authInstance, callback);
  } catch (err) {
    console.warn('Auth subscription warning:', err);
    return () => {};
  }
}

// Firestore Project & Report Helpers with Local Storage fallback
const LOCAL_PROJECTS_KEY = 'cinematch_local_projects';
const LOCAL_REPORTS_KEY = 'cinematch_local_reports';

export async function saveProject(project: FilmProject): Promise<void> {
  // Always save to LocalStorage for instant access
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(LOCAL_PROJECTS_KEY);
      const list: FilmProject[] = stored ? JSON.parse(stored) : [];
      const index = list.findIndex(p => p.id === project.id);
      if (index >= 0) {
        list[index] = project;
      } else {
        list.unshift(project);
      }
      localStorage.setItem(LOCAL_PROJECTS_KEY, JSON.stringify(list));
    } catch (e) {
      console.warn('LocalStorage save error:', e);
    }
  }

  // Persist to Firestore if available
  try {
    const firestore = getFirebaseDb();
    const ref = doc(firestore, 'projects', project.id);
    await setDoc(ref, project, { merge: true });
  } catch (error) {
    console.warn('Firestore project save skipped (local persisted):', error);
  }
}

export async function saveReport(report: CineMatchReport): Promise<void> {
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(LOCAL_REPORTS_KEY);
      const list: CineMatchReport[] = stored ? JSON.parse(stored) : [];
      const index = list.findIndex(r => r.id === report.id);
      if (index >= 0) {
        list[index] = report;
      } else {
        list.unshift(report);
      }
      localStorage.setItem(LOCAL_REPORTS_KEY, JSON.stringify(list));
    } catch (e) {
      console.warn('LocalStorage report save error:', e);
    }
  }

  try {
    const firestore = getFirebaseDb();
    const ref = doc(firestore, 'reports', report.id);
    await setDoc(ref, report, { merge: true });
  } catch (error) {
    console.warn('Firestore report save skipped (local persisted):', error);
  }
}

export async function getLocalOrRemoteProjects(): Promise<FilmProject[]> {
  let localList: FilmProject[] = [];
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(LOCAL_PROJECTS_KEY);
      if (stored) {
        localList = JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Local read error:', e);
    }
  }

  try {
    const firestore = getFirebaseDb();
    const q = query(collection(firestore, 'projects'), orderBy('updatedAt', 'desc'));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      const remoteList: FilmProject[] = [];
      snapshot.forEach(doc => {
        remoteList.push(doc.data() as FilmProject);
      });
      // Merge unique
      const mergedMap = new Map<string, FilmProject>();
      localList.forEach(p => mergedMap.set(p.id, p));
      remoteList.forEach(p => mergedMap.set(p.id, p));
      return Array.from(mergedMap.values());
    }
  } catch (error) {
    // Firestore rules or offline, return local
  }

  return localList;
}

export async function getLocalOrRemoteReports(): Promise<CineMatchReport[]> {
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(LOCAL_REPORTS_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Local read reports error:', e);
    }
  }
  return [];
}

// Convenient Aliases
export const onAuthChange = subscribeToAuth;
export const signOutUser = logoutUser;
export const saveProjectToFirestore = async (userId: string, project: FilmProject) => saveProject(project);
export const saveReportToFirestore = async (userId: string, report: CineMatchReport) => saveReport(report);
export const getProjectsFromFirestore = async (userId: string) => getLocalOrRemoteProjects();
export const getReportsFromFirestore = async (userId: string) => getLocalOrRemoteReports();

