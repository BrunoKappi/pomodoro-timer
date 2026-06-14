import { useCallback, useEffect, useRef, useState } from "react";
import store from "./redux/store";
import { incrementMinutesFocused } from "./redux/timerSlice";

interface UseCountdownProps {
  minutes: number;
  onStart?: () => void;
  onStop?: () => void;
  onComplete?: () => void;
}

export default function useCountdown({ minutes, onStart, onStop, onComplete }: UseCountdownProps) {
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
      store.dispatch(incrementMinutesFocused());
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

  const start = useCallback(() => {
    setTicking(true);
    onStartRef.current?.();
  }, []);

  const stop = useCallback(() => {
    setTicking(false);
    onStopRef.current?.();
  }, []);

  const reset = useCallback(() => {
    setTicking(false);
    setProgress(0);
    onStopRef.current?.();
  }, []);

  useEffect(() => {
    settime(minutes * 60);
  }, [minutes]);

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
