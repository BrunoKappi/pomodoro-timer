import { useCallback, useEffect, useRef, useState } from "react";
import store from "./redux/store";
import { incrementMinutesFocused } from "./redux/timerSlice";

interface UseCountdownProps {
  mode?: string;
  minutes: number;
  onStart?: () => void;
  onStop?: () => void;
  onComplete?: () => void;
}

const RUNTIME_STORAGE_KEY = "timerRuntime";

interface TimerRuntime {
  mode?: string;
  ticking: boolean;
  endAt: number | null;
  pausedTimeLeft: number | null;
}

function saveRuntime(runtime: TimerRuntime) {
  try {
    localStorage.setItem(RUNTIME_STORAGE_KEY, JSON.stringify(runtime));
  } catch {
    // Ignore storage errors
  }
}

function loadRuntime(): TimerRuntime | null {
  try {
    const raw = localStorage.getItem(RUNTIME_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function useCountdown({ mode, minutes, onStart, onStop, onComplete }: UseCountdownProps) {
  const timerId = useRef<any>(null);
  const [time, settime] = useState(minutes * 60);
  const [progress, setProgress] = useState(0);
  const [timeLeft, setTime] = useState(time);
  const [ticking, setTicking] = useState(false);
  const [seconds, setseconds] = useState(0);

  // Keep callback refs stable to avoid resetting interval
  const onCompleteRef = useRef(onComplete);
  const onStartRef = useRef(onStart);
  const onStopRef = useRef(onStop);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    onStartRef.current = onStart;
  }, [onStart]);

  useEffect(() => {
    onStopRef.current = onStop;
  }, [onStop]);

  const clear = () => {
    if (timerId.current) {
      clearInterval(timerId.current);
      timerId.current = null;
    }
  };

  useEffect(() => {
    if (seconds >= 60) {
      setseconds(0);
      store.dispatch(incrementMinutesFocused(undefined));
    }
  }, [seconds]);

  useEffect(() => {
    if (ticking) {
      timerId.current = setInterval(() => {
        setTime((prevTimeLeft) => {
          if (prevTimeLeft <= 1) {
            setTicking(false);
            clear();
            setTimeout(() => {
              onCompleteRef.current?.();
            }, 0);
            return 0;
          }
          return prevTimeLeft - 1;
        });

        setProgress((prevProgress) => prevProgress + 1);

        setseconds((current) => current + 1);
      }, 1000);
    } else {
      clear();
    }

    return clear;
  }, [ticking]);

  useEffect(() => {
    setTime(time);
  }, [time]);

  const restoredRef = useRef(false);
  const timeLeftRef = useRef(timeLeft);
  useEffect(() => {
    timeLeftRef.current = timeLeft;
  }, [timeLeft]);

  const start = useCallback(() => {
    const currentLeft = timeLeftRef.current;
    setTicking(true);
    saveRuntime({
      mode,
      ticking: true,
      endAt: Date.now() + currentLeft * 1000,
      pausedTimeLeft: null,
    });
    onStartRef.current?.();
  }, [mode]);

  const stop = useCallback(() => {
    setTicking(false);
    saveRuntime({
      mode,
      ticking: false,
      endAt: null,
      pausedTimeLeft: timeLeftRef.current,
    });
    onStopRef.current?.();
  }, [mode]);

  const reset = useCallback(
    (overrideMinutes?: number) => {
      const targetSeconds = (overrideMinutes ?? minutes) * 60;
      setTicking(false);
      clear();
      settime(targetSeconds);
      setTime(targetSeconds);
      setProgress(0);
      setseconds(0);
      saveRuntime({
        mode,
        ticking: false,
        endAt: null,
        pausedTimeLeft: targetSeconds,
      });
      onStopRef.current?.();
    },
    [minutes, mode]
  );

  useEffect(() => {
    const targetSeconds = minutes * 60;
    settime(targetSeconds);

    if (!restoredRef.current) {
      restoredRef.current = true;
      const runtime = loadRuntime();
      if (runtime && runtime.mode === mode) {
        if (runtime.ticking && runtime.endAt) {
          const remaining = Math.ceil((runtime.endAt - Date.now()) / 1000);
          if (remaining > 0 && remaining <= targetSeconds) {
            setTime(remaining);
            setProgress(targetSeconds - remaining);
            setTicking(true);
            return;
          } else if (remaining <= 0) {
            setTime(0);
            setProgress(targetSeconds);
            setTicking(false);
            setTimeout(() => {
              onCompleteRef.current?.();
            }, 0);
            return;
          }
        } else if (
          !runtime.ticking &&
          typeof runtime.pausedTimeLeft === "number" &&
          runtime.pausedTimeLeft >= 0 &&
          runtime.pausedTimeLeft <= targetSeconds
        ) {
          setTime(runtime.pausedTimeLeft);
          setProgress(targetSeconds - runtime.pausedTimeLeft);
          return;
        }
      }
    }

    setTime(targetSeconds);
    setProgress(0);
  }, [minutes, mode]);

  return {
    start,
    stop,
    reset,
    seconds,
    ticking,
    timeLeft,
    progress: time > 0 ? (progress / time) * 100 : 0,
  };
}
