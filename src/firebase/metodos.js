import {
  collection,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  where,
  query,
} from "firebase/firestore";
import { db } from "../firebase/index";

export const PomodorosCollectionRef = collection(db, "Pomodoros");

export const FIREBASE_GetDocIDByUid = async (uid) => {
  const CollectionRef = collection(db, "Pomodoros");
  const Query = query(CollectionRef, where("user.uid", "==", uid));
  const querySnapshot = await getDocs(Query);
  const matchedDocs = querySnapshot.docs.map((doc) => ({
    ...doc.data(),
    docID: doc.id,
  }));
  const matchedDoc = matchedDocs[0];
  return matchedDoc?.docID || "SemDocID";
};

export const FIREBASE_GetDocs = async () => {
  const CollectionRef = collection(db, "Pomodoros");
  const data = await getDocs(CollectionRef);
  return data.docs.map((doc) => ({ ...doc.data(), docID: doc.id }));
};

export const FIREBASE_Update = async (Store) => {
  if (Store?.timer?.user?.docID) {
    await updateDoc(doc(db, "Pomodoros", Store?.timer?.user?.docID), Store?.timer);
  }
};

export const FIREBASE_GET = async (docID) => {
  if (!docID) return;
  const docRef = doc(db, "Pomodoros", docID);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return docSnap.data();
  }
  return null;
};

export const FIREBASE_CreateUserPomodoro = async (Payload) => {
  const CollectionRef = collection(db, "Pomodoros");
  return addDoc(CollectionRef, Payload);
};

export const FIREBASE_DeleteUserData = async (docID) => {
  if (!docID) return;
  const userDoc = doc(db, "Pomodoros", docID);
  await deleteDoc(userDoc);
};
