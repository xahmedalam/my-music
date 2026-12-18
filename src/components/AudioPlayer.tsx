import {
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume1,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { usePlayerStore } from "../store/PlayerStore";
import type { TSong } from "../temp/songs";

export default function AudioPlayer() {
  const audioElementRef = useRef<HTMLAudioElement | null>(null);
  const currentCollection = usePlayerStore((state) => state.currentCollection);
  const currentSongIndex = usePlayerStore((state) => state.currentSongIndex);
  const isPlaying = usePlayerStore((state) => state.isPlaying);
  const duration = usePlayerStore((state) => state.duration);
  const currentTime = usePlayerStore((state) => state.currentTime);
  const volume = usePlayerStore((state) => state.volume);
  const togglePlay = usePlayerStore((state) => state.togglePlay);
  const setDuration = usePlayerStore((state) => state.setDuration);
  const setCurrentTime = usePlayerStore((state) => state.setCurrentTime);
  const setVolume = usePlayerStore((state) => state.setVolume);
  const previousFn = usePlayerStore((state) => state.previousFn);
  const nextFn = usePlayerStore((state) => state.nextFn);

  let currentSong: TSong | null = null;

  if (currentCollection !== null && currentSongIndex !== null) {
    currentSong = currentCollection.songs[currentSongIndex];
  }

  useEffect(() => {
    if (!audioElementRef.current) return;

    if (isPlaying) {
      audioElementRef.current.play();
    } else {
      audioElementRef.current.pause();
    }

    // Set durtion when metadata is loaded
    audioElementRef.current.onloadedmetadata = () => {
      const _duration = audioElementRef.current?.duration;
      // console.log(_duration);
      if (_duration) {
        setDuration(parseFloat(_duration.toFixed(1)));
      }
    };

    // Update zustand store currentTime
    audioElementRef.current.ontimeupdate = () => {
      const _currentTime = audioElementRef.current?.currentTime;
      // console.log(_currentTime);
      if (_currentTime) {
        setCurrentTime(parseFloat(_currentTime.toFixed(1)));
      }
    };
  }, [currentSong, audioElementRef, isPlaying, setCurrentTime, setDuration]);

  // console.log(currentSong, isPlaying);

  function handleSeek(e: React.ChangeEvent<HTMLInputElement>) {
    if (!audioElementRef.current) return;

    audioElementRef.current.currentTime = parseFloat(e.target.value);
  }

  function handleVolume(e: React.ChangeEvent<HTMLInputElement>) {
    if (!audioElementRef.current) return;

    audioElementRef.current.volume = parseInt(e.target.value) / 100;
    // Update zustand store volume
    setVolume(parseInt(e.target.value));
  }

  if (!currentSong)
    return (
      <div className="flex items-center justify-center">
        Please select a song
      </div>
    );

  // console.log(volume)
  const formatedCurrentTime = new Date(currentTime * 1000)
    .toISOString()
    .substring(14, 19);
  const formatedDuration = new Date(duration * 1000)
    .toISOString()
    .substring(14, 19);

  return (
    <section className="w-full z-50">
      <div className="h-full container mx-auto text-base-content grid grid-cols-2 md:grid-cols-3 px-4 py-3">
        {/* Left */}
        <div className="flex gap-4 items-center">
          <img
            src={currentSong.imageUrl}
            alt="song image"
            className="size-14 rounded-lg"
          />
          <div>
            <p className="text-lg font-medium">{currentSong.name}</p>
            <p className="text-xs">{currentSong.artist}</p>
          </div>
        </div>
        {/* Middle */}
        <div className="flex flex-col items-center justify-between">
          {/* Top */}
          <div className="flex gap-2">
            <button className="btn" onClick={previousFn}>
              <SkipBack className="size-5" />
            </button>
            <button
              className="btn rounded-full size-10 p-0"
              onClick={() => togglePlay()}
            >
              {isPlaying ? (
                <Pause className="size-5" />
              ) : (
                <Play className="size-5" />
              )}
            </button>
            <button className="btn" onClick={nextFn}>
              <SkipForward className="size-5" />
            </button>
          </div>
          {/* Bottom */}
          <div className="flex gap-2 w-full items-center">
            <span>{formatedCurrentTime}</span>
            <input
              type="range"
              min={0}
              max={duration | 0}
              value={currentTime | 0}
              onChange={(e) => handleSeek(e)}
              className="range range-xs w-full"
            />
            <span>{formatedDuration}</span>
          </div>
        </div>
        {/* Right */}
        <div className="hidden md:flex items-center justify-end gap-1">
          {volume === 0 && <VolumeX className="size-5" />}
          {volume > 0 && volume <= 50 && <Volume1 className="size-5" />}
          {volume > 50 && <Volume2 className="size-5" />}
          <input
            type="range"
            min={0}
            max={100}
            value={volume}
            step={1}
            onChange={(e) => handleVolume(e)}
            className="range range-xs w-32"
          />
          <span className="w-10">{volume}%</span>
        </div>

        {currentSong && (
          <audio
            ref={audioElementRef}
            src={currentSong.songUrl}
            itemType="audio/mpeg"
            onEnded={nextFn}
          ></audio>
        )}
      </div>
    </section>
  );
}
