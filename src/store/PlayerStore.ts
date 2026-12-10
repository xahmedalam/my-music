import { create } from "zustand";
import type { TSong } from "../temp/songs";

type TPlayerStore = {
  currentSong: TSong | null;
  isPlaying: boolean;
  duration: number;
  currentTime: number;
  volume: number;
  play: (song: TSong) => void;
  pause: () => void;
  togglePlay: () => void;
  setDuration: (duration: number) => void;
  setCurrentTime: (currentTime: number) => void;
  setVolume: (volume: number) => void;
};

export const usePlayerStore = create<TPlayerStore>()((set) => ({
  currentSong: null,
  isPlaying: false,
  duration: 0,
  currentTime: 0,
  volume: 100,

  play: (newSong) => set(() => ({ currentSong: newSong, isPlaying: true })),
  pause: () => set(() => ({ isPlaying: false })),
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  setDuration: (duration) => set(() => ({ duration: duration })),
  setCurrentTime: (currentTime) => set(() => ({ currentTime: currentTime })),
  setVolume: (volume) => set(() => ({ volume: volume })),
}));
