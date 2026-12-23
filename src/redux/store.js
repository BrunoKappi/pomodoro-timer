import { configureStore } from "@reduxjs/toolkit";
import timerReducer, { loadState } from "./timerSlice";
import { timerService } from "../services/timerService";

const preloadedTimer = loadState();

const store = configureStore({
  reducer: {
    timer: timerReducer,
  },
  preloadedState: preloadedTimer ? { timer: preloadedTimer } : undefined,
});

// Registrar mudanças na store usando o timerService
const logChanges = () => {
  const state = store.getState().timer;
  timerService.saveState(state);
};

// Inscreva a função logChanges para ser chamada sempre que houver uma mudança na store
const unsubscribe = store.subscribe(logChanges);

export default store;
