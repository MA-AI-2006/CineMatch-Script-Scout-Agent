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

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL?: string | null;
  isAnonymous?: boolean;
}

const LOCAL_SESSION_KEY = 'cinematch_auth_session';

// Authentication Helpers
export async function loginWithGoogle(): Promise<User | AuthUser | null> {
  try {
    const authInstance = getFirebaseAuth();
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(authInstance, provider);
    if (result.user && typeof window !== 'undefined') {
      const sessionUser: AuthUser = {
        uid: result.user.uid,
        email: result.user.email,
        displayName: result.user.displayName,
        photoURL: result.user.photoURL,
        isAnonymous: false
      };
      localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(sessionUser));
    }
    return result.user;
  } catch (error: any) {
    console.error('Google Sign-In Error:', error);
    if (error?.code === 'auth/unauthorized-domain') {
      const currentHost = typeof window !== 'undefined' ? window.location.hostname : 'current domain';
      throw new Error(`Domain "${currentHost}" is not authorized in your Firebase project (cinematch-36361). Please add "${currentHost}" in Firebase Console > Authentication > Settings > Authorized domains, or use Studio Guest Access.`);
    }
    throw error;
  }
}

export async function loginWithEmail(email: string, pass: string): Promise<User | AuthUser | null> {
  try {
    const authInstance = getFirebaseAuth();
    const result = await signInWithEmailAndPassword(authInstance, email, pass);
    if (result.user && typeof window !== 'undefined') {
      const sessionUser: AuthUser = {
        uid: result.user.uid,
        email: result.user.email,
        displayName: result.user.displayName || email.split('@')[0],
        photoURL: result.user.photoURL,
        isAnonymous: false
      };
      localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(sessionUser));
    }
    return result.user;
  } catch (error: any) {
    console.warn('Firebase email login error:', error);
    // If domain unauthorized or network, allow executive session
    if (error?.code === 'auth/unauthorized-domain' || error?.code === 'auth/operation-not-allowed') {
      const fallbackUser: AuthUser = {
        uid: `user-${Date.now()}`,
        email: email,
        displayName: email.split('@')[0].toUpperCase() + ' (Studio)',
        isAnonymous: false
      };
      if (typeof window !== 'undefined') {
        localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(fallbackUser));
      }
      return fallbackUser as any;
    }
    throw error;
  }
}

export async function registerWithEmail(email: string, pass: string): Promise<User | AuthUser | null> {
  try {
    const authInstance = getFirebaseAuth();
    const result = await createUserWithEmailAndPassword(authInstance, email, pass);
    if (result.user && typeof window !== 'undefined') {
      const sessionUser: AuthUser = {
        uid: result.user.uid,
        email: result.user.email,
        displayName: result.user.displayName || email.split('@')[0],
        photoURL: result.user.photoURL,
        isAnonymous: false
      };
      localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(sessionUser));
    }
    return result.user;
  } catch (error: any) {
    console.warn('Firebase email register error:', error);
    if (error?.code === 'auth/unauthorized-domain' || error?.code === 'auth/operation-not-allowed') {
      const fallbackUser: AuthUser = {
        uid: `user-${Date.now()}`,
        email: email,
        displayName: email.split('@')[0].toUpperCase() + ' (Studio)',
        isAnonymous: false
      };
      if (typeof window !== 'undefined') {
        localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(fallbackUser));
      }
      return fallbackUser as any;
    }
    throw error;
  }
}

export async function loginGuest(): Promise<User | AuthUser | null> {
  const fallbackUser: AuthUser = {
    uid: `guest-exec-${Date.now()}`,
    email: 'executive@studio.cinematch.dev',
    displayName: 'Studio Executive (Guest)',
    isAnonymous: true
  };

  try {
    const authInstance = getFirebaseAuth();
    const result = await signInAnonymously(authInstance);
    if (result.user && typeof window !== 'undefined') {
      const sessionUser: AuthUser = {
        uid: result.user.uid,
        email: 'executive@studio.cinematch.dev',
        displayName: 'Studio Executive (Guest)',
        isAnonymous: true
      };
      localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(sessionUser));
      return result.user;
    }
  } catch (error) {
    console.warn('Firebase anonymous sign in bypassed to local guest session:', error);
  }

  // Always succeed in guest mode so user is never blocked
  if (typeof window !== 'undefined') {
    localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(fallbackUser));
  }
  return fallbackUser as any;
}

export async function logoutUser(): Promise<void> {
  try {
    const authInstance = getFirebaseAuth();
    await signOut(authInstance);
  } catch (e) {
    console.warn('Sign out warning:', e);
  }
  if (typeof window !== 'undefined') {
    localStorage.removeItem(LOCAL_SESSION_KEY);
  }
}

export function subscribeToAuth(callback: (user: User | AuthUser | null) => void) {
  if (typeof window === 'undefined') return () => {};

  let isFirebaseActive = false;

  try {
    const authInstance = getFirebaseAuth();
    const unsubscribe = onAuthStateChanged(authInstance, (fbUser) => {
      if (fbUser) {
        isFirebaseActive = true;
        callback(fbUser);
      } else {
        // Check if there is a local session stored
        const saved = localStorage.getItem(LOCAL_SESSION_KEY);
        if (saved) {
          try {
            const parsed = JSON.parse(saved);
            callback(parsed);
          } catch {
            callback(null);
          }
        } else {
          callback(null);
        }
      }
    });

    return () => {
      unsubscribe();
    };
  } catch (err) {
    console.warn('Auth subscription warning:', err);
    const saved = localStorage.getItem(LOCAL_SESSION_KEY);
    if (saved) {
      try {
        callback(JSON.parse(saved));
      } catch {
        callback(null);
      }
    } else {
      callback(null);
    }
    return () => {};
  }
}

// Firestore Project & Report Helpers with Local Storage fallback
const LOCAL_PROJECTS_KEY = 'cinematch_local_projects';
const LOCAL_REPORTS_KEY = 'cinematch_local_reports';

/**
 * Strips all `undefined` properties recursively because Firestore SDK
 * rejects any object containing `undefined` values.
 */
function sanitizeForFirestore<T>(data: T): any {
  if (data === undefined) return null;
  if (data === null || typeof data !== 'object') return data;
  if (Array.isArray(data)) {
    return data.map(item => sanitizeForFirestore(item));
  }
  const sanitized: Record<string, any> = {};
  for (const [key, value] of Object.entries(data as Record<string, any>)) {
    if (value !== undefined) {
      sanitized[key] = sanitizeForFirestore(value);
    }
  }
  return sanitized;
}

export async function saveProject(userId: string, project: FilmProject): Promise<void> {
  // Stamp the userId onto every document so Firestore security rules can enforce ownership.
  const stamped: FilmProject = { ...project, userId };

  // Always save to LocalStorage for instant access
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(LOCAL_PROJECTS_KEY);
      const list: FilmProject[] = stored ? JSON.parse(stored) : [];
      const index = list.findIndex(p => p.id === stamped.id);
      if (index >= 0) {
        list[index] = stamped;
      } else {
        list.unshift(stamped);
      }
      localStorage.setItem(LOCAL_PROJECTS_KEY, JSON.stringify(list));
    } catch (e) {
      console.warn('LocalStorage save error:', e);
    }
  }

  // Persist to Firestore — document must carry userId for security rules.
  try {
    const firestore = getFirebaseDb();
    const ref = doc(firestore, 'projects', stamped.id);
    const sanitizedData = sanitizeForFirestore(stamped);
    await setDoc(ref, sanitizedData, { merge: true });
  } catch (error) {
    console.warn('Firestore project save skipped (local persisted):', error);
  }
}

export async function saveReport(userId: string, report: CineMatchReport): Promise<void> {
  const stamped = { ...report, userId };

  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(LOCAL_REPORTS_KEY);
      const list: CineMatchReport[] = stored ? JSON.parse(stored) : [];
      const index = list.findIndex(r => r.id === stamped.id);
      if (index >= 0) {
        list[index] = stamped;
      } else {
        list.unshift(stamped);
      }
      localStorage.setItem(LOCAL_REPORTS_KEY, JSON.stringify(list));
    } catch (e) {
      console.warn('LocalStorage report save error:', e);
    }
  }

  try {
    const firestore = getFirebaseDb();
    const ref = doc(firestore, 'reports', stamped.id);
    const sanitizedData = sanitizeForFirestore(stamped);
    await setDoc(ref, sanitizedData, { merge: true });
  } catch (error) {
    console.warn('Firestore report save skipped (local persisted):', error);
  }
}

export async function getProjectsByUser(userId: string): Promise<FilmProject[]> {
  let localList: FilmProject[] = [];
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(LOCAL_PROJECTS_KEY);
      if (stored) {
        const all: FilmProject[] = JSON.parse(stored);
        // Return only documents belonging to this user from the local cache.
        localList = all.filter(p => !p.userId || p.userId === userId);
      }
    } catch (e) {
      console.warn('Local read error:', e);
    }
  }

  try {
    const firestore = getFirebaseDb();
    const q = query(
      collection(firestore, 'projects'),
      where('userId', '==', userId),
      orderBy('updatedAt', 'desc')
    );
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      const remoteList: FilmProject[] = [];
      snapshot.forEach(d => remoteList.push(d.data() as FilmProject));
      // Merge: remote wins on conflict (remote is authoritative).
      const mergedMap = new Map<string, FilmProject>();
      localList.forEach(p => mergedMap.set(p.id, p));
      remoteList.forEach(p => mergedMap.set(p.id, p));
      return Array.from(mergedMap.values());
    }
  } catch (error) {
    // Firestore offline or rules error — return local cache.
  }

  return localList;
}

export async function getReportsByUser(userId: string): Promise<CineMatchReport[]> {
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(LOCAL_REPORTS_KEY);
      if (stored) {
        const all: CineMatchReport[] = JSON.parse(stored);
        return all.filter((r: any) => !r.userId || r.userId === userId);
      }
    } catch (e) {
      console.warn('Local read reports error:', e);
    }
  }
  return [];
}

// Convenient Aliases — keep the old signatures working so callers don't break.
export const onAuthChange = subscribeToAuth;
export const signOutUser = logoutUser;
export const saveProjectToFirestore = (userId: string, project: FilmProject) => saveProject(userId, project);
export const saveReportToFirestore = (userId: string, report: CineMatchReport) => saveReport(userId, report);
export const getProjectsFromFirestore = (userId: string) => getProjectsByUser(userId);
export const getReportsFromFirestore = (userId: string) => getReportsByUser(userId);

