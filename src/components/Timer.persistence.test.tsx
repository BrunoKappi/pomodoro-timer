import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, act, fireEvent, cleanup } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import timerReducer, {
  loadState,
  toggleAutoBreaks,
  updateModeTime,
} from "../redux/timerSlice";
import { timerService } from "../services/timerService";
import Timer from "./Timer";
import { POMODORO } from "../constants";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => {
      const map: Record<string, string> = {
        "app.timeToFocus": "Time to focus!",
        "app.timeForABreak": "Time for a break!",
        "app.confirmEarly": "Confirm early?",
        "app.start": "Start",
        "app.stop": "Pause",
        "settings.pomodoro": "Pomodoro",
        "settings.short": "Short Break",
        "settings.long": "Long Break",
      };
      return map[key] || key;
    },
  }),
}));

vi.mock("../util", () => ({
  formatTime: (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  },
  player: () => ({
    play: vi.fn(),
    stop: vi.fn(),
    setAudio: vi.fn(),
    setVolume: vi.fn(),
  }),
  updateFavicon: vi.fn(),
}));

function createPersistedStore() {
  const preloaded = loadState();
  const store = configureStore({
    reducer: { timer: timerReducer },
    preloadedState: preloaded ? { timer: preloaded } : undefined,
  });
  store.subscribe(() => {
    timerService.saveState(store.getState().timer);
  });
  return store;
}

describe("Timer persistence and wall-clock resumption", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-23T14:00:00Z"));
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("persists settings and resumes countdown by wall-clock time after reload even when cookies are declined", () => {
    localStorage.setItem("cookieConsent", "declined");

    const store1 = createPersistedStore();
    store1.dispatch(updateModeTime({ mode: POMODORO, time: 1 }));
    store1.dispatch(toggleAutoBreaks(undefined));

    const { unmount } = render(
      <Provider store={store1}>
        <Timer />
      </Provider>
    );

    expect(screen.getByText("01:00")).toBeTruthy();
    fireEvent.click(screen.getByText("Start"));

    // Run for 10 seconds -> 00:50 left
    act(() => {
      vi.advanceTimersByTime(10 * 1000);
    });
    expect(screen.getByText("00:50")).toBeTruthy();

    // Simulate page close / reload and 5 seconds passing while closed
    unmount();
    act(() => {
      vi.advanceTimersByTime(5 * 1000);
    });

    // Re-create store from localStorage (simulating reload)
    const store2 = createPersistedStore();
    expect(store2.getState().timer.modes[POMODORO].time).toBe(1);
    expect(store2.getState().timer.autoBreaks).toBe(true);

    render(
      <Provider store={store2}>
        <Timer />
      </Provider>
    );

    // Should resume at 00:45 and still be running (Pause button visible)
    expect(screen.getByText("00:45")).toBeTruthy();
    expect(screen.getByText("Pause")).toBeTruthy();
  });
});
