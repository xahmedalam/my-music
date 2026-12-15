import { Pause, Play } from "lucide-react";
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
  const play = usePlayerStore((state) => state.play);
  const pause = usePlayerStore((state) => state.pause);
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

  return (
    <section className="bg-blue-500 w-full h-20 fixed bottom-0">
      <div className="h-full container mx-auto bg-black text-white">
        {currentSong && (
          <audio
            ref={audioElementRef}
            src={currentSong.songUrl}
            itemType="audio/mpeg"
            onEnded={nextFn}
          ></audio>
        )}
        <span>Playing: {currentSong ? currentSong.name : "NULL"}</span>
        <button className="btn" onClick={() => play()}>
          Play
        </button>
        <button className="btn" onClick={() => pause()}>
          Pause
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
        <button className="btn" onClick={previousFn}>
          Previous
        </button>
        <button className="btn" onClick={nextFn}>
          Next
        </button>
        <span>{currentTime}</span>
        <input
          type="range"
          min={0}
          max={duration | 0}
          value={currentTime | 0}
          onChange={(e) => handleSeek(e)}
          className="range text-blue-300 [--range-bg:orange] [--range-thumb:blue] [--range-fill:0]"
        />
        <span>{duration}</span>
        <input
          type="range"
          min={0}
          max={100}
          value={volume}
          step={1}
          onChange={(e) => handleVolume(e)}
          className="range w-32 text-blue-300 [--range-bg:orange] [--range-thumb:blue] [--range-fill:0]"
        />
        <span>{volume}</span>
      </div>
    </section>
  );
}
