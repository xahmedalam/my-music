import { usePlayerStore } from "../store/PlayerStore";
import type { TSongCollection } from "../temp/songs";

export default function SongCard({
  collection,
  songIndex,
}: {
  collection: TSongCollection;
  songIndex: number;
}) {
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

  return (
    <li
      className="card bg-base-100 w-fit shadow-sm cursor-pointer hover:bg-base-100/90 transition-colors"
      onClick={handlePlay}
    >
      <figure>
        <img
          className="aspect-square size-52"
          src={song.imageUrl}
          alt="Shoes"
        />
      </figure>
      <div className="card-body p-4">
        <h2 className="card-title">{song.name}</h2>
        <p>{song.artist}</p>
        <p>index: {songIndex}</p>
      </div>
    </li>
  );
}
