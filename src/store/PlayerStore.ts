import { create } from "zustand";
import type { TSong } from "../temp/songs";

type TPlayerStore = {
  currentSong: TSong | null;
  isPlaying: boolean;
  play: (song: TSong) => void;
  pause: () => void;
  togglePlay: () => void;
};

export const usePlayerStore = create<TPlayerStore>()((set) => ({
  currentSong: null,
  isPlaying: false,

  play: (newSong) => set(() => ({ currentSong: newSong, isPlaying: true })),
  pause: () => set(() => ({ isPlaying: false })),
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
}));
