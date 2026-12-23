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
  signInWithRedirect,
  getRedirectResult,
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
          const localState = store.getState().timer;
          const hasLocalProgress =
            (localState.minutesFocused || 0) > 0 ||
            Object.keys(localState.days || {}).length > 0;
          const hasRemoteProgress =
            (DADOS?.minutesFocused || 0) > 0 ||
            Object.keys(DADOS?.days || {}).length > 0;

          let finalData = { ...DADOS, user: { ...user, docID: docID } };

          if (hasLocalProgress && hasRemoteProgress) {
            const shouldMerge = window.confirm(
              "Você possui dados locais neste navegador. Deseja mesclar seus dados locais com os da sua conta? (Cancelar para usar apenas os dados da conta)"
            );
            if (shouldMerge) {
              const mergedDays = { ...(DADOS?.days || {}) };
              for (const [date, entry] of Object.entries(localState.days || {})) {
                if (mergedDays[date]) {
                  mergedDays[date] = {
                    ...mergedDays[date],
                    minutes: (mergedDays[date].minutes || 0) + (entry.minutes || 0),
                  };
                } else {
                  mergedDays[date] = entry;
                }
              }
              finalData = {
                ...DADOS,
                minutesFocused: (DADOS?.minutesFocused || 0) + (localState.minutesFocused || 0),
                days: mergedDays,
                daysAccessed: Object.keys(mergedDays).length,
                dayStreak: Math.max(DADOS?.dayStreak || 0, localState.dayStreak || 0),
                user: { ...user, docID: docID },
              };
            }
          } else if (hasLocalProgress && !hasRemoteProgress) {
            finalData = {
              ...localState,
              user: { ...user, docID: docID },
            };
          }

          store.dispatch(setAll(finalData));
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
provider.setCustomParameters({ prompt: "select_account" });
const FacebookProvider = new FacebookAuthProvider();

getRedirectResult(auth).catch((error) => {
  console.error("Erro no retorno do login com Google:", error);
});

export const getAuthErrorMessage = (error) => {
  const code = error?.code || "";
  switch (code) {
    case "auth/popup-closed-by-user":
      return "A janela de login foi fechada antes de concluir. Tente novamente.";
    case "auth/cancelled-popup-request":
      return "Já existe uma solicitação de login em andamento.";
    case "auth/popup-blocked":
      return "O navegador bloqueou o popup de login. Permita popups para este site e tente novamente.";
    case "auth/unauthorized-domain":
      return "Este domínio não está autorizado no Firebase Authentication. Adicione-o nos domínios autorizados.";
    case "auth/operation-not-allowed":
      return "O login com Google não está habilitado no Firebase Authentication.";
    case "auth/network-request-failed":
      return "Falha de conexão. Verifique sua internet e tente novamente.";
    case "auth/account-exists-with-different-credential":
      return "Já existe uma conta com este e-mail usando outro método de login.";
    default:
      return error?.message
        ? `Não foi possível entrar com Google: ${error.message}`
        : "Não foi possível entrar com Google. Tente novamente.";
  }
};

export const signInWithGoogle = async () => {
  try {
    return await signInWithPopup(auth, provider);
  } catch (error) {
    if (error?.code === "auth/popup-blocked") {
      await signInWithRedirect(auth, provider);
      return null;
    }
    throw error;
  }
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
