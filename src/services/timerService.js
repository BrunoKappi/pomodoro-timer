import {
  FIREBASE_GetDocIDByUid,
  FIREBASE_GET,
  FIREBASE_CreateUserPomodoro,
  FIREBASE_Update,
  FIREBASE_DeleteUserData,
} from "../firebase/metodos";

/**
 * Service layer to handle state loading and saving.
 * Decouples the application (Redux / Components) from Firebase / LocalStorage.
 */
class TimerService {
  /**
   * Save the timer state either to Firebase (if logged in) or LocalStorage (if anonymous).
   */
  async saveState(state) {
    if (!state) return;

    try {
      const uid = state.user?.uid;
      const docID = state.user?.docID;

      if (uid && docID && state.sync) {
        // Logged in: Sync/save to Firebase
        await FIREBASE_Update({ timer: state });
      } else if (!uid) {
        // Anonymous/Not logged in: Save to LocalStorage
        const serializedState = JSON.stringify(state);
        localStorage.setItem("timerState", serializedState);
      }
    } catch (error) {
      console.error("Error saving timer state:", error);
    }
  }

  /**
   * Load the local state from LocalStorage.
   */
  loadLocalState() {
    try {
      const serializedState = localStorage.getItem("timerState");
      if (serializedState === null) {
        return undefined;
      }
      return JSON.parse(serializedState);
    } catch (error) {
      console.error("Error loading local state:", error);
      return undefined;
    }
  }

  /**
   * Retrieve the Firebase document ID for a given user UID.
   */
  async getUserDocID(uid) {
    return await FIREBASE_GetDocIDByUid(uid);
  }

  /**
   * Retrieve state from Firebase.
   */
  async getRemoteState(docID) {
    return await FIREBASE_GET(docID);
  }

  /**
   * Create a new user record in Firebase.
   */
  async createRemoteUser(payload) {
    return await FIREBASE_CreateUserPomodoro(payload);
  }

  /**
   * Delete user data from Firebase.
   */
  async deleteRemoteUser(docID) {
    return await FIREBASE_DeleteUserData(docID);
  }
}

export const timerService = new TimerService();

