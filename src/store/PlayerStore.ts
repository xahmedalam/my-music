import { create } from "zustand";
import type { TSongCollection } from "../temp/songs";

type TPlayerStore = {
  currentCollection: TSongCollection | null;
  currentSongIndex: number | null;
  isPlaying: boolean;
  duration: number;
  currentTime: number;
  volume: number;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  setDuration: (duration: number) => void;
  setCurrentTime: (currentTime: number) => void;
  setVolume: (volume: number) => void;
  previousFn: () => void;
  nextFn: () => void;
  setCurrentCollection: (collection: TSongCollection) => void;
  setCurrentSongIndex: (index: number) => void;
};

export const usePlayerStore = create<TPlayerStore>()((set) => ({
  currentCollection: null,
  currentSongIndex: null,
  isPlaying: false,
  duration: 0,
  currentTime: 0,
  volume: 100,

  play: () => set(() => ({ isPlaying: true })),
  pause: () => set(() => ({ isPlaying: false })),
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  setDuration: (duration) => set(() => ({ duration: duration })),
  setCurrentTime: (currentTime) => set(() => ({ currentTime: currentTime })),
  setVolume: (volume) => set(() => ({ volume: volume })),
  previousFn: () =>
    set((state) => {
      if (state.currentSongIndex === null || state.currentCollection === null)
        return {};

      if (state.currentSongIndex > 0)
        return { currentSongIndex: state.currentSongIndex - 1 };

      return {};
    }),
  nextFn: () =>
    set((state) => {
      if (state.currentSongIndex === null || state.currentCollection === null)
        return {};

      if (state.currentSongIndex < state.currentCollection.songs.length - 1)
        return { currentSongIndex: state.currentSongIndex + 1 };

      return {};
    }),
  setCurrentCollection: (collection) =>
    set(() => ({ currentCollection: collection })),
  setCurrentSongIndex: (index) => set(() => ({ currentSongIndex: index })),
}));
