import { createSlice } from "@reduxjs/toolkit";
import {
  POMODORO,
  LONG_BREAK,
  SHORT_BREAK,
  SLOW_TICKING,
  DIGITAL_SOUND,
} from "../constants";

// Função para carregar o estado inicial da store do localStorage
const loadState = () => {
  try {
    const serializedState = localStorage.getItem("timerState");
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState);
  } catch (error) {
    return undefined;
  }
};

// Função para salvar o estado da store no localStorage
export const saveTimerState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem("timerState", serializedState);
  } catch {
    // Ignore write errors
  }
};

const initialState = loadState() || {
  mode: POMODORO,
  round: 1,
  autoBreaks: false,
  autoPomodoros: false,
  longBreakInterval: 4,
  alarmSound: DIGITAL_SOUND,
  alarmVolume: 50,
  alarmRepeat: 1,
  tickingSound: SLOW_TICKING,
  tickingVolume: 50,
  modes: {
    [POMODORO]: {
      id: POMODORO,
      label: "Pomodoro",
      time: 25,
    },
    [SHORT_BREAK]: {
      id: SHORT_BREAK,
      label: "Short Break",
      time: 5,
    },
    [LONG_BREAK]: {
      id: LONG_BREAK,
      label: "Long Break",
      time: 15,
    },
  },
  user: {
    uid: "",
    email: "",
    photoURL: "",
    displayName: "",
  },
};

export const timerSlice = createSlice({
  name: "timer",
  initialState,
  reducers: {
    setMode: (state, action) => {
      state.mode = action.payload;
    },
    incrementRound: (state) => {
      state.round += 1;
    },
    updateModeTime: (state, action) => { 
      const { mode, time } = action.payload;
      state.modes[mode].time = time;
    },
    setUser: (state, action) => {
      const { uid, email, photoURL, displayName } = action.payload;
      state.user = {
        uid: uid,
        email: email,
        photoURL: photoURL,
        displayName: displayName,
      };
    },
    toggleAutoBreaks: (state) => {
      state.autoBreaks = !state.autoBreaks;
    },
    toggleAutoPomodoros: (state) => {
      state.autoPomodoros = !state.autoPomodoros;
    },
    setLongBreakInterval: (state, action) => {
      state.longBreakInterval = action.payload;
    },
    setAlarmSound: (state, action) => {
      state.alarmSound = action.payload;
    },
    setAlarmVolume: (state, action) => {
      state.alarmVolume = action.payload;
    },
    setAlarmRepeat: (state, action) => {
      state.alarmRepeat = action.payload;
    },
    setTickingSound: (state, action) => {
      state.tickingSound = action.payload;
    },
    setTickingVolume: (state, action) => {
      state.tickingVolume = action.payload;
    },
  },
});

export const {
  setMode,
  incrementRound,
  updateModeTime,
  toggleAutoBreaks,
  toggleAutoPomodoros,
  setLongBreakInterval,
  setAlarmSound,
  setAlarmVolume,
  setAlarmRepeat,
  setTickingSound,
  setTickingVolume,
  setUser
} = timerSlice.actions;

export default timerSlice.reducer;
