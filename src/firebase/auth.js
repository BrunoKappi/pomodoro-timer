import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import { auth } from "./index";
import {
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  FacebookAuthProvider,
  updatePassword,
} from "firebase/auth";

import { setUser } from "../redux/timerSlice";
import store from "../redux/store";

onAuthStateChanged(auth, (currentUser) => {
  //console.log("LOG AUTHCHANGED", currentUser ? currentUser : "VAZIO");
  //const dispatch = useDispatch();

  const user = {
    email: currentUser?.email || "",
    uid: currentUser?.uid || "",
    photoURL: currentUser?.photoURL || "",
    displayName: currentUser?.displayName || "",
  };

  store.dispatch(setUser(user));
});

export const mudarSenha = async (novaSenha) => {
  return updatePassword(auth.currentUser, novaSenha);
};

export const resetarSenha = async (email) => {
  return sendPasswordResetEmail(auth, email);
};

export const registerUserWithEmailAndPassword = async (email, senha) => {
  return createUserWithEmailAndPassword(auth, email, senha);
};

export const logiWithEmailAndPassword = (email, senha) => {
  return signInWithEmailAndPassword(auth, email, senha);
};

export const logout = async () => {
  await signOut(auth);
};

const provider = new GoogleAuthProvider();
const FacebookProvider = new FacebookAuthProvider();

export const signInWithGoogle = () => {
  return signInWithPopup(auth, provider);
};

export const signInWithFacebook = () => {
  signInWithPopup(auth, FacebookProvider)
    .then((result) => {
      const name = result.user.displayName;
      const email = result.user.email;
      const profilePic = result.user.photoURL;
    })
    .catch((error) => {
      //console.log(error);
    });
};
