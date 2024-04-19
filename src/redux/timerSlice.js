import { createSlice } from "@reduxjs/toolkit";
import {
  POMODORO,
  LONG_BREAK,
  SHORT_BREAK,
  SLOW_TICKING,
  DIGITAL_SOUND,
} from "../constants";
import { CreateUserPomodoro } from "../firebase/metodos";

// Função para carregar o estado inicial da store do localStorage
export const loadState = () => {
  try {
    const serializedState = localStorage.getItem("timerState");
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState);
  } catch (error) {
    return initialState;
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
  sync: false,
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
  creatingUser: false,
  user: {
    docID: "",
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
    setAll: (state, action) => {
      console.log("PAYLOAD", action.payload);
      state.autoBreaks = action.payload.autoBreaks;
      state.mode = action.payload.mode;
      state.round = action.payload.round;
      state.autoBreaks = action.payload.autoBreaks;
      state.autoPomodoros = action.payload.autoPomodoros;
      state.longBreakInterval = action.payload.longBreakInterval;
      state.alarmSound = action.payload.alarmSound;
      state.alarmVolume = action.payload.alarmVolume;
      state.alarmRepeat = action.payload.alarmRepeat;
      state.tickingSound = action.payload.tickingSound;
      state.tickingVolume = action.payload.tickingVolume;
      state.sync = true;
      state.modes = action.payload.modes;
      state.creatingUser = false;
      state.user = action.payload.user;
    },
    setMode: (state, action) => {
      state.mode = action.payload;
    },
    setSync: (state, action) => {
      state.sync = true;
    },
    setcreatingUser: (state, action) => {
      state.creatingUser = true;
    },
    unsetcreatingUser: (state, action) => {
      state.creatingUser = false;
    },
    incrementRound: (state) => {
      state.round += 1;
    },
    updateModeTime: (state, action) => {
      const { mode, time } = action.payload;
      state.modes[mode].time = time;
    },
    setUser: (state, action) => {
      const { uid, email, photoURL, displayName, docID } = action.payload;
      state.user = {
        uid: uid,
        email: email,
        photoURL: photoURL,
        displayName: displayName,
        docID: docID,
      };
    },
    setdocID: (state, action) => {
      state.user.docID = action.payload;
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
  setUser,
  setcreatingUser,
  unsetcreatingUser,
  setdocID,
  setAll,
  setSync,
} = timerSlice.actions;

export default timerSlice.reducer;
