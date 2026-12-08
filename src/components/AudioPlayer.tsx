import { useEffect, useRef } from "react";
import { usePlayerStore } from "../store/PlayerStore";

const tempSong = {
  name: `1.pop.mp3`,
  artist: "Ashir Wajahat",
  imageUrl: "https://i.scdn.co/image/ab67616d0000aa54518e98ce0ef69f7ce0781157",
  songUrl: `/songs/pop/1.pop.mp3`,
  category: "pop",
};

export default function AudioPlayer() {
  const audioElementRef = useRef<HTMLAudioElement | null>(null);
  const currentSong = usePlayerStore((state) => state.currentSong);
  const isPlaying = usePlayerStore((state) => state.isPlaying);
  const play = usePlayerStore((state) => state.play);
  const pause = usePlayerStore((state) => state.pause);

  useEffect(() => {
    if (!currentSong || !audioElementRef.current) return;

    if (isPlaying) {
      audioElementRef.current.play();
    } else {
      audioElementRef.current.pause();
    }
  }, [currentSong, audioElementRef, isPlaying]);

  console.log(currentSong, isPlaying);

  return (
    <section className="bg-blue-500 w-full h-20 fixed bottom-0">
      <div className="h-full container mx-auto bg-black text-white">
        {currentSong !== null && (
          <audio
            ref={audioElementRef}
            src={currentSong.songUrl}
            itemType="audio/mpeg"
          ></audio>
        )}
        Audio Player
        <button className="btn" onClick={() => play(tempSong)}>
          Play
        </button>
        <button className="btn" onClick={() => pause()}>
          Pause
        </button>
      </div>
    </section>
  );
}
