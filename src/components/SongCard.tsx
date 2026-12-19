import { cn } from "../lib/utils";
import { usePlayerStore } from "../store/PlayerStore";
import type { TSongCollection } from "../temp/songs";

export default function SongCard({
  collection,
  songIndex,
}: {
  collection: TSongCollection;
  songIndex: number;
}) {
  const currentCollection = usePlayerStore((state) => state.currentCollection);
  const currentSongIndex = usePlayerStore((state) => state.currentSongIndex);
  const setCurrentCollection = usePlayerStore(
    (state) => state.setCurrentCollection,
  );
  const setCurrentSongIndex = usePlayerStore(
    (state) => state.setCurrentSongIndex,
  );
  const play = usePlayerStore((state) => state.play);
  const song = collection.songs[songIndex];

  function handlePlay() {
    setCurrentCollection(collection);
    setCurrentSongIndex(songIndex);
    play();
  }

  let isActive = false;

  if (
    currentCollection?.id === collection.id &&
    currentSongIndex === songIndex
  ) {
    isActive = true;
  }

  return (
    <li
      className={cn(
        "card bg-base-300 w-fit shadow-sm cursor-pointer hover:bg-base-200 transition-colors",
        isActive && "bg-primary hover:bg-primary/80",
      )}
      onClick={handlePlay}
    >
      <figure>
        <img
          className="aspect-square size-32 lg:size-52"
          src={song.imageUrl}
          alt="Shoes"
        />
      </figure>
      <div className="card-body p-4">
        <h2 className="card-title text-base lg:text-lg">{song.name}</h2>
        <p>{song.artist}</p>
      </div>
    </li>
  );
}
