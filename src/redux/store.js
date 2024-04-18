import { configureStore } from "@reduxjs/toolkit";
import timerReducer, { saveTimerState } from "./timerSlice";

const store = configureStore({
  reducer: {
    timer: timerReducer,
  },
});

// Função para registrar mudanças na store no console
const logChanges = () => {
  //console.log("LOG STORE", store.getState().timer);
  saveTimerState(store.getState().timer);
};

// Inscreva a função logChanges para ser chamada sempre que houver uma mudança na store
const unsubscribe = store.subscribe(logChanges);

export default store;
