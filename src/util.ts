interface PlayerProps {
  asset?: string;
  volume?: number;
  loop?: boolean;
}

export function player({ asset, volume = 0.5, loop = false }: PlayerProps = {}) {
  const audio = new Audio();
  if (asset) {
    audio.src = asset;
  }
  audio.volume = volume;

  if (loop) {
    audio.addEventListener(
      "ended",
      () => {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      },
      false
    );
  }

  const play = () => {
    if (audio.paused || !audio.currentTime) {
      audio.play().catch(() => {});
    }
  };

  const stop = () => {
    audio.pause();
  };

  const setVolume = (value: number) => {
    audio.volume = value / 100;
  };

  const setAudio = (src: string) => {
    audio.src = src;
  };

  return {
    play,
    stop,
    setVolume,
    setAudio,
  };
}
