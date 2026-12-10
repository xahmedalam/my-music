import { usePlayerStore } from "../store/PlayerStore";
import type { TSong } from "../temp/songs";

export default function SongCard({ song }: { song: TSong }) {
  const play = usePlayerStore((state) => state.play);

  return (
    <li
      className="card bg-base-100 w-fit shadow-sm cursor-pointer hover:bg-base-100/90 transition-colors"
      onClick={() => play(song)}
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
      </div>
    </li>
  );
}
