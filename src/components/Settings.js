import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import Input from "./Input";
import Modal from "./Modal";
import Select from "./Select";
import Slider from "./Slider";
import Switch from "./Switch";
import Button from "./Button";
import {
  setAlarmRepeat,
  setAlarmSound,
  setAlarmVolume,
  setLongBreakInterval,
  setTickingSound,
  setTickingVolume,
  toggleAutoBreaks,
  toggleAutoPomodoros,
  updateModeTime,
} from "../redux/timerSlice";
import {
  BELL_SOUND,
  DIGITAL_SOUND,
  FAST_TICKING,
  LONG_BREAK,
  NO_SOUND,
  POMODORO,
  SHORT_BREAK,
  SLOW_TICKING,
} from "../constants";

const SettingsItem = ({ children, col }) => (
  <div className={`py-3 border-t border-slate-100 dark:border-slate-800/80 flex ${col ? "flex-col gap-2.5 items-stretch" : "flex-row justify-between items-center"}`}>
    {children}
  </div>
);

const SettingsLabel = ({ children }) => (
  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 select-none">
    {children}
  </label>
);

export default function Settings() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const alarmSounds = [
    { value: BELL_SOUND, label: t("settings.bell") },
    { value: DIGITAL_SOUND, label: t("settings.digital") },
  ];

  const tickingSounds = [
    { value: NO_SOUND, label: t("settings.none") },
    { value: FAST_TICKING, label: t("settings.tickingFast") },
    { value: SLOW_TICKING, label: t("settings.tickingSlow") },
  ];

  const back = (e) => {
    e.stopPropagation();
    navigate("/");
  };

  const {
    modes,
    autoBreaks,
    autoPomodoros,
    longBreakInterval,
    alarmSound,
    alarmVolume,
    alarmRepeat,
    tickingSound,
    tickingVolume,
  } = useSelector((state) => state.timer);

  return (
    <Modal className="max-w-md">
      <div>
        <div className="px-5 py-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3 select-none">
            {t("settings.title")}
          </h2>
          
          <div className="flex flex-col">
            <SettingsItem col>
              <SettingsLabel>{t("settings.timeMinutes")}</SettingsLabel>
              <div className="flex gap-2 mt-1">
                <Input
                  key={modes[POMODORO].id}
                  className="flex-1"
                  onChange={(e) => {
                    dispatch(
                      updateModeTime({
                        mode: modes[POMODORO].id,
                        time: parseInt(e.target.value) || 1,
                      })
                    );
                  }}
                  min={1}
                  label={t("settings.pomodoro")}
                  type="number"
                  value={modes[POMODORO].time}
                  compact
                />

                <Input
                  key={modes[SHORT_BREAK].id}
                  className="flex-1"
                  onChange={(e) => {
                    dispatch(
                      updateModeTime({
                        mode: modes[SHORT_BREAK].id,
                        time: parseInt(e.target.value) || 1,
                      })
                    );
                  }}
                  min={1}
                  label={t("settings.short")}
                  type="number"
                  value={modes[SHORT_BREAK].time}
                  compact
                />

                <Input
                  key={modes[LONG_BREAK].id}
                  className="flex-1"
                  onChange={(e) => {
                    dispatch(
                      updateModeTime({
                        mode: modes[LONG_BREAK].id,
                        time: parseInt(e.target.value) || 1,
                      })
                    );
                  }}
                  min={1}
                  label={t("settings.long")}
                  type="number"
                  value={modes[LONG_BREAK].time}
                  compact
                />
              </div>
            </SettingsItem>

            <SettingsItem>
              <SettingsLabel>{t("settings.autoStartBreaks")}</SettingsLabel>
              <Switch
                on={autoBreaks}
                onClick={() => dispatch(toggleAutoBreaks())}
              />
            </SettingsItem>

            <SettingsItem>
              <SettingsLabel>{t("settings.autoStartPomodoros")}</SettingsLabel>
              <Switch
                on={autoPomodoros}
                onClick={() => dispatch(toggleAutoPomodoros())}
              />
            </SettingsItem>

            <SettingsItem>
              <SettingsLabel>{t("settings.longBreakInterval")}</SettingsLabel>
              <Input
                className="w-24"
                min={1}
                type="number"
                value={longBreakInterval}
                onChange={(e) => dispatch(setLongBreakInterval(parseInt(e.target.value) || 1))}
                compact
              />
            </SettingsItem>

            <SettingsItem col>
              <div className="flex justify-between items-center gap-4">
                <SettingsLabel>{t("settings.alarmSound")}</SettingsLabel>
                <div className="flex-shrink-0">
                  <Select
                    value={alarmSound}
                    items={alarmSounds}
                    onChange={(val) => dispatch(setAlarmSound(val))}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between gap-4 mt-1">
                <div className="flex-1">
                  <Slider
                    value={alarmVolume}
                    onChange={(e) => dispatch(setAlarmVolume(parseInt(e.target.value) || 0))}
                  />
                </div>
                <Input
                  min={1}
                  type="number"
                  label={t("settings.repeat")}
                  value={alarmRepeat}
                  onChange={(e) => dispatch(setAlarmRepeat(parseInt(e.target.value) || 1))}
                  className="w-28 flex-shrink-0"
                  compact
                />
              </div>
            </SettingsItem>

            <SettingsItem col>
              <div className="flex justify-between items-center gap-4">
                <SettingsLabel>{t("settings.tickingSound")}</SettingsLabel>
                <div className="flex-shrink-0">
                  <Select
                    value={tickingSound}
                    items={tickingSounds}
                    onChange={(val) => dispatch(setTickingSound(val))}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between gap-4 mt-1">
                <div className="flex-1">
                  <Slider
                    value={tickingVolume}
                    onChange={(e) => dispatch(setTickingVolume(parseInt(e.target.value) || 0))}
                  />
                </div>
              </div>
            </SettingsItem>
          </div>
        </div>

        <footer className="px-5 py-3 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-100 dark:border-slate-800 flex justify-end">
          <Button 
            onClick={back}
            className="bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-100 dark:hover:bg-slate-200 dark:text-slate-950 font-semibold px-5 py-1.5 rounded-lg text-sm shadow-sm"
          >
            OK
          </Button>
        </footer>
      </div>
    </Modal>
  );
}
