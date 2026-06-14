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

import {
  loadState,
  setAll,
  setcreatingUser,
  setdocID,
  setSync,
  setUser,
} from "../redux/timerSlice";
import store from "../redux/store";
import { timerService } from "../services/timerService";

onAuthStateChanged(auth, (currentUser) => {
  const user = {
    email: currentUser?.email || "",
    uid: currentUser?.uid || "",
    photoURL: currentUser?.photoURL || "",
    displayName: currentUser?.displayName || "",
    docID: "",
  };

  store.dispatch(setUser(user));

  if (store.getState().timer.user.uid) {
    timerService.getUserDocID(user.uid).then((docID) => {
      if (docID === "SemDocID") {
        if (
          !store.getState().timer.user.docID &&
          store.getState().timer.user.docID !== "SemDocID"
        ) {
          timerService.createRemoteUser(store.getState().timer)
            .then((data) => {
              store.dispatch(setdocID(data.id));
              timerService.getRemoteState(data.id).then((DADOS) => {
                const NewData = { ...DADOS, user: { ...user, docID: data.id } };
                store.dispatch(setAll(NewData));
              });
            })
            .catch((Erro) => {
              console.error("Erro ao registrar no Firebase:", Erro);
            });
        }
      } else {
        timerService.getRemoteState(docID).then((DADOS) => {
          const NewData = { ...DADOS, user: { ...user, docID: docID } };
          store.dispatch(setAll(NewData));
        });
      }
    });
  } else {
    store.dispatch(setAll(loadState()))
  }
});

export const mudarSenha = async (novaSenha) => {
  return updatePassword(auth.currentUser, novaSenha);
};

export const resetarSenha = async (email) => {
 // console.log("RESET DE SENHA");
  return sendPasswordResetEmail(auth, email);
};

export const registerUserWithEmailAndPassword = async (email, senha) => {
 // console.log("DEBUG registerUserWithEmailAndPassword");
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
