import React, { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { Play, Square, SkipForward } from "lucide-react";
import Progress from "./Progress";
import { incrementRound, setMode } from "../redux/timerSlice";
import {
  LONG_BREAK,
  POMODORO,
  SHORT_BREAK,
} from "../constants";
import { updateFavicon, updateTitle, formatTime } from "../helpers";
import useCountdown from "../useCountdown";
import { player } from "../util";

const buttonSound = player({
  asset: "https://cdn.bkappi.com/ProjectsAssets/Pomodoro/sounds/button-press.wav",
  volume: 0.5,
});

const tickingAudio = player({
  loop: true,
});

const alarmAudio = player({});

const ModeTabButton = ({ children, active, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200
        ${active 
          ? "bg-white/15 text-white shadow-sm ring-1 ring-white/10" 
          : "text-white/70 hover:text-white hover:bg-white/5"
        }
      `}
    >
      {children}
    </button>
  );
};

const PrimaryButton = ({ active, onClick, textStyle }) => {
  const { t } = useTranslation();
  return (
    <button
      onClick={onClick}
      className={`
        flex items-center justify-center gap-2 h-14 min-w-[12.5rem] px-8 rounded-xl font-bold uppercase tracking-wider text-base
        bg-white transition-all duration-200 active:translate-y-[2px]
        ${active 
          ? "shadow-none translate-y-[2px] opacity-90" 
          : "shadow-[0_6px_0_0_rgba(235,235,235,0.9)] hover:shadow-[0_4px_0_0_rgba(235,235,235,0.9)] hover:translate-y-[2px] active:shadow-none"
        }
        ${textStyle}
      `}
    >
      {active ? (
        <>
          <Square className="w-4 h-4 fill-current" />
          <span>{t("app.stop")}</span>
        </>
      ) : (
        <>
          <Play className="w-4 h-4 fill-current" />
          <span>{t("app.start")}</span>
        </>
      )}
    </button>
  );
};

const NextButton = ({ onClick, show }) => (
  <button 
    onClick={onClick} 
    className={`
      flex items-center justify-center w-12 h-12 rounded-xl text-white hover:bg-white/10 active:scale-95 transition-all duration-200
      ${show ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
    `}
  >
    <SkipForward className="w-5 h-5" />
  </button>
);

const Timer = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const {
    mode,
    round,
    modes,
    tickingSound,
    tickingVolume,
    alarmSound,
    alarmVolume,
    autoPomodoros,
    autoBreaks,
  } = useSelector((state) => state.timer);

  const { ticking, start, stop, reset, timeLeft, progress } =
    useCountdown({
      minutes: modes[mode].time,
      onStart: () => {
        updateFavicon(mode);
        if (mode === POMODORO) {
          tickingAudio.play();
        }
      },
      onStop: () => {
        updateFavicon();
        if (mode === POMODORO) {
          tickingAudio.stop();
        }
      },
      onComplete: () => {
        next();
        if (mode === POMODORO) {
          tickingAudio.stop();
        }
        alarmAudio.play();
      },
    });

  // Custom function to update page title with translations dynamically
  useEffect(() => {
    const message = mode === POMODORO ? t("app.timeToFocus") : t("app.timeForABreak");
    document.title = `${formatTime(timeLeft)} - ${message}`;
  }, [mode, timeLeft, t]);

  const jumpTo = useCallback(
    (id) => {
      reset();
      updateFavicon(id);
      dispatch(setMode(id));
    },
    [dispatch, reset]
  );

  useEffect(() => {
    tickingAudio.stop();
    tickingAudio.setAudio(tickingSound);
    if (ticking && mode === POMODORO) {
      tickingAudio.play();
    }
  }, [mode, ticking, tickingSound]);

  useEffect(() => {
    alarmAudio.setAudio(alarmSound);
  }, [alarmSound]);

  useEffect(() => {
    tickingAudio.setVolume(tickingVolume);
  }, [tickingVolume]);

  useEffect(() => {
    alarmAudio.setVolume(alarmVolume);
  }, [alarmVolume]);

  const next = useCallback(() => {
    switch (mode) {
      case LONG_BREAK:
      case SHORT_BREAK:
        jumpTo(POMODORO);
        if (autoPomodoros) {
          start();
        }
        break;
      default:
        jumpTo(SHORT_BREAK);
        dispatch(incrementRound());
        if (autoBreaks) {
          start();
        }
        break;
    }
  }, [dispatch, jumpTo, mode, autoPomodoros, autoBreaks, start]);

  const confirmAction = useCallback(
    (cb) => {
      let allowed = true;
      if (ticking) {
        stop();
        allowed = confirm(t("app.confirmEarly"));
        start();
      }

      if (allowed) {
        cb();
      }
    },
    [start, stop, ticking, t]
  );

  const confirmNext = useCallback(() => {
    confirmAction(next);
  }, [confirmAction, next]);

  const confirmJump = useCallback(
    (id) => {
      confirmAction(() => jumpTo(id));
    },
    [confirmAction, jumpTo]
  );

  const toggleTimer = useCallback(() => {
    buttonSound.play();
    if (ticking) {
      stop();
    } else {
      start();
    }
  }, [start, stop, ticking]);

  const modeColors = {
    pomodoro: "text-pomodoro",
    short_break: "text-shortBreak",
    long_break: "text-longBreak",
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <Progress percent={progress} />
      <div className="w-full bg-white/5 dark:bg-slate-900/10 backdrop-blur-md rounded-2xl py-8 px-6 shadow-modern text-center">
        <div className="flex justify-center gap-1.5 mb-6 bg-black/10 p-1 rounded-xl w-fit mx-auto">
          <ModeTabButton
            active={modes[POMODORO].id === mode}
            onClick={() => confirmJump(modes[POMODORO].id)}
          >
            {t("settings.pomodoro")}
          </ModeTabButton>

          <ModeTabButton
            active={modes[SHORT_BREAK].id === mode}
            onClick={() => confirmJump(modes[SHORT_BREAK].id)}
          >
            {t("settings.short")}
          </ModeTabButton>

          <ModeTabButton
            active={modes[LONG_BREAK].id === mode}
            onClick={() => confirmJump(modes[LONG_BREAK].id)}
          >
            {t("settings.long")}
          </ModeTabButton>
        </div>

        <div className="text-7xl md:text-8xl font-bold tracking-tighter tabular-nums my-6 drop-shadow-sm select-none">
          {formatTime(timeLeft)}
        </div>

        <div className="flex items-center justify-between mt-6">
          <div className="w-12 h-12" />
          <PrimaryButton
            active={ticking}
            onClick={toggleTimer}
            textStyle={modeColors[mode] || "text-pomodoro"}
          />
          <NextButton
            show={ticking}
            onClick={confirmNext}
          />
        </div>
      </div>
      
      <div className="text-center mt-6">
        <div className="text-sm font-semibold tracking-wider uppercase text-white/60 mb-1">
          #{round} {t("app.round")}
        </div>
        <footer className="text-lg font-medium text-white/90">
          {mode === POMODORO ? t("app.timeToFocus") : t("app.timeForABreak")}
        </footer>
      </div>
    </div>
  );
};

export default Timer;
