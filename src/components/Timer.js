/* eslint-disable no-restricted-globals */
import { useCallback, useEffect } from "react";
import clsx from "clsx";
import Icon from "./Icon";
import Progress from "./Progress";
import classes from "./Timer.module.css";
import { connect, useDispatch, useSelector } from "react-redux";
import { incrementRound, setMode } from "../redux/timerSlice";
import {
  CONFIRM,
  LONG_BREAK,
  POMODORO,
  SHORT_BREAK,
  START,
  STOP,
  TIME_FOR_A_BREAK,
  TIME_TO_FOCUS,
} from "../constants";
import { updateFavicon, updateTitle, formatTime } from "../helpers";
import useCountdown from "../useCountdown";
import { player } from "../util";
import moment from "moment";

const buttonSound = player({
  asset: "sounds/button-press.wav",
  volume: 0.5,
});

const tickingAudio = player({
  loop: true,
});

const alarmAudio = player({});

const SecondaryButton = ({ children, active, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={clsx(
        classes.secondaryButton,
        active && classes.secondaryActive
      )}>
      {children}
    </button>
  );
};

const PrimaryButton = ({ active, onClick, color }) => (
  <button
    onClick={onClick}
    className={clsx(
      classes.primaryButton,
      active && classes.primaryActive,
      color
    )}>
    {active ? STOP : START}
  </button>
);

const NextButton = ({ onClick, className }) => (
  <button onClick={onClick} className={clsx(classes.nextButton, className)}>
    <Icon name="skip_next" size={48} />
  </button>
);

const Timer = () => {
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

  const { ticking, start, stop, reset, timeLeft, progress, seconds } =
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

  useEffect(() => {
    updateTitle(timeLeft, mode);
  }, [mode, timeLeft]);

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

  //console.log("MPDES", modes);

  const confirmAction = useCallback(
    (cb) => {
      let allowed = true;
      if (ticking) {
        stop();
        allowed = confirm(CONFIRM);
        start();
      }

      if (allowed) {
        cb();
      }
    },
    [start, stop, ticking]
  );

  const confirmNext = useCallback(() => {
    // console.log("confirmNext");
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

  return (
    <div>
      <Progress percent={progress} />
      <div className={classes.container}>
        <div className={classes.content}>
          <ul>
            {/* {Object.values(modes).map(({ id, label }) => (
              <SecondaryButton
                key={id}
                active={id === mode}
                id={id}
                onClick={() => confirmJump(id)}>
                {label}
              </SecondaryButton>
            ))} */}

            <SecondaryButton
              key={modes[POMODORO].id}
              active={modes[POMODORO].id === mode}
              id={modes[POMODORO].id}
              onClick={() => confirmJump(modes[POMODORO].id)}>
              {modes[POMODORO].label}
            </SecondaryButton>

            <SecondaryButton
              key={modes[SHORT_BREAK].id}
              active={modes[SHORT_BREAK].id === mode}
              id={modes[SHORT_BREAK].id}
              onClick={() => confirmJump(modes[SHORT_BREAK].id)}>
              {modes[SHORT_BREAK].label}
            </SecondaryButton>

            <SecondaryButton
              key={modes[LONG_BREAK].id}
              active={modes[LONG_BREAK].id === mode}
              id={modes[LONG_BREAK].id}
              onClick={() => confirmJump(modes[LONG_BREAK].id)}>
              {modes[LONG_BREAK].label}
            </SecondaryButton>
          </ul>
          <div className={classes.time}>{formatTime(timeLeft)}</div>
          <div className={classes.actionButtons}>
            <div className={classes.left} />
            <PrimaryButton
              active={ticking}
              onClick={toggleTimer}
              color={classes[mode]}
            />
            <div className={classes.right}>
              <NextButton
                className={ticking && classes.showNext}
                onClick={confirmNext}
              />
            </div>
          </div>
        </div>
        <div className={classes.counter}>#{round} pomodoros</div>
        {/* <div className={classes.counter}>Seconds{seconds}</div> */}
        <footer className={classes.footer}>
          {mode === POMODORO ? TIME_TO_FOCUS : TIME_FOR_A_BREAK}
        </footer>
      </div>
    </div>
  );
};

const ConnectedTimer = connect((state) => {
  return {
    timerSlice: state.timer,
  };
})(Timer);

export default ConnectedTimer;
