import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
import {
  LONG_BREAK,
  POMODORO,
  SHORT_BREAK,
  TIME_FOR_A_BREAK,
  TIME_TO_FOCUS,
} from "./constants";

dayjs.extend(duration);

export function formatTime(time: number): string {
  // @ts-ignore
  return dayjs.duration(time, "seconds").format("mm:ss");
}

export function updateTitle(time: number, mode: string): void {
  const message = mode === POMODORO ? TIME_TO_FOCUS : TIME_FOR_A_BREAK;
  document.title = `${formatTime(time)} - ${message}`;
}

function getFaviconEl(): HTMLLinkElement | null {
  return document.getElementById("favicon") as HTMLLinkElement | null;
}

export function updateFavicon(mode?: string): void {
  const favicon = getFaviconEl();
  if (!favicon) return;

  switch (mode) {
    case POMODORO:
      favicon.href = "https://cdn.bkappi.com/ProjectsAssets/BkappiGeneral/bkappiIcon.ico";
      break;
    case SHORT_BREAK:
      favicon.href = "https://cdn.bkappi.com/ProjectsAssets/Pomodoro/favicon-green-16x16.png";
      break;
    case LONG_BREAK:
      favicon.href = "https://cdn.bkappi.com/ProjectsAssets/Pomodoro/favicon-blue-16x16.png";
      break;
    default:
      favicon.href = "https://cdn.bkappi.com/ProjectsAssets/BkappiGeneral/bkappiIcon.ico";
      break;
  }
}
