import { configureStore } from "@reduxjs/toolkit";
import timerReducer from "./timerSlice";
import { timerService } from "../services/timerService";

const store = configureStore({
  reducer: {
    timer: timerReducer,
  },
});

// Registrar mudanças na store usando o timerService
const logChanges = () => {
  const state = store.getState().timer;
  timerService.saveState(state);
};

// Inscreva a função logChanges para ser chamada sempre que houver uma mudança na store
const unsubscribe = store.subscribe(logChanges);

export default store;
