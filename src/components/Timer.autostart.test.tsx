import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, act, fireEvent, cleanup } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import timerReducer, {
  toggleAutoBreaks,
  toggleAutoPomodoros,
  setLongBreakInterval,
  updateModeTime,
} from "../redux/timerSlice";
import Timer from "./Timer";
import { POMODORO, SHORT_BREAK, LONG_BREAK } from "../constants";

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

function createTestStore() {
  return configureStore({
    reducer: {
      timer: timerReducer,
    },
  });
}

describe("Timer auto-start combinations", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    window.confirm = vi.fn(() => true);
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  const setupShortDurations = (
    store: ReturnType<typeof createTestStore>,
    autoBreaks: boolean,
    autoPomodoros: boolean
  ) => {
    store.dispatch(updateModeTime({ mode: POMODORO, time: 1 }));
    store.dispatch(updateModeTime({ mode: SHORT_BREAK, time: 1 }));
    store.dispatch(updateModeTime({ mode: LONG_BREAK, time: 1 }));
    store.dispatch(setLongBreakInterval(2));
    if (autoBreaks) store.dispatch(toggleAutoBreaks(undefined));
    if (autoPomodoros) store.dispatch(toggleAutoPomodoros(undefined));
  };

  it("auto-starts breaks and pomodoros with full configured duration and enters long break at interval", () => {
    const store = createTestStore();
    setupShortDurations(store, true, true);

    render(
      <Provider store={store}>
        <Timer />
      </Provider>
    );

    expect(screen.getByText("01:00")).toBeTruthy();
    expect(store.getState().timer.mode).toBe(POMODORO);
    expect(store.getState().timer.round).toBe(1);

    // Start first Pomodoro
    fireEvent.click(screen.getByText("Start"));

    // Complete 60s of Pomodoro 1
    act(() => {
      vi.advanceTimersByTime(60 * 1000);
    });
    act(() => {
      vi.runOnlyPendingTimers();
    });

    // Should now be in SHORT_BREAK with full 01:00 and round incremented once to 2
    expect(store.getState().timer.mode).toBe(SHORT_BREAK);
    expect(store.getState().timer.round).toBe(2);
    expect(screen.getByText("01:00")).toBeTruthy();
    expect(document.title).toContain("01:00 - Time for a break!");

    // Pause and resume during auto-started break
    fireEvent.click(screen.getByText("Pause"));
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.getByText("01:00")).toBeTruthy();
    fireEvent.click(screen.getByText("Start"));

    // Complete 60s of Short Break
    act(() => {
      vi.advanceTimersByTime(60 * 1000);
    });
    act(() => {
      vi.runOnlyPendingTimers();
    });

    // Should auto-start Pomodoro 2 with full 01:00
    expect(store.getState().timer.mode).toBe(POMODORO);
    expect(store.getState().timer.round).toBe(2);
    expect(screen.getByText("01:00")).toBeTruthy();
    expect(document.title).toContain("01:00 - Time to focus!");

    // Complete 60s of Pomodoro 2 -> interval is 2, so next should be LONG_BREAK
    act(() => {
      vi.advanceTimersByTime(60 * 1000);
    });
    act(() => {
      vi.runOnlyPendingTimers();
    });

    expect(store.getState().timer.mode).toBe(LONG_BREAK);
    expect(store.getState().timer.round).toBe(3);
    expect(screen.getByText("01:00")).toBeTruthy();
  });

  it("auto-starts only breaks and stops at next pomodoro with full duration", () => {
    const store = createTestStore();
    setupShortDurations(store, true, false);

    render(
      <Provider store={store}>
        <Timer />
      </Provider>
    );

    fireEvent.click(screen.getByText("Start"));

    // Complete Pomodoro 1
    act(() => {
      vi.advanceTimersByTime(60 * 1000);
    });
    act(() => {
      vi.runOnlyPendingTimers();
    });

    // Break auto-started with full 01:00
    expect(store.getState().timer.mode).toBe(SHORT_BREAK);
    expect(screen.getByText("01:00")).toBeTruthy();

    // Complete Short Break
    act(() => {
      vi.advanceTimersByTime(60 * 1000);
    });
    act(() => {
      vi.runOnlyPendingTimers();
    });

    // Should be at POMODORO with full 01:00 and NOT running (Start button visible)
    expect(store.getState().timer.mode).toBe(POMODORO);
    expect(screen.getByText("01:00")).toBeTruthy();
    expect(screen.getByText("Start")).toBeTruthy();
  });

  it("auto-starts only pomodoros after manual break", () => {
    const store = createTestStore();
    setupShortDurations(store, false, true);

    render(
      <Provider store={store}>
        <Timer />
      </Provider>
    );

    fireEvent.click(screen.getByText("Start"));

    // Complete Pomodoro 1
    act(() => {
      vi.advanceTimersByTime(60 * 1000);
    });
    act(() => {
      vi.runOnlyPendingTimers();
    });

    // Should be at SHORT_BREAK, paused (autoBreaks is false)
    expect(store.getState().timer.mode).toBe(SHORT_BREAK);
    expect(screen.getByText("01:00")).toBeTruthy();
    expect(screen.getByText("Start")).toBeTruthy();

    // Manually start break and complete it
    fireEvent.click(screen.getByText("Start"));
    act(() => {
      vi.advanceTimersByTime(60 * 1000);
    });
    act(() => {
      vi.runOnlyPendingTimers();
    });

    // Pomodoro 2 should auto-start with full 01:00
    expect(store.getState().timer.mode).toBe(POMODORO);
    expect(screen.getByText("01:00")).toBeTruthy();
    expect(screen.getByText("Pause")).toBeTruthy();
  });
});
