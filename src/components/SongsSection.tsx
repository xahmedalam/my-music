import { cn } from "../lib/utils";
import { allSongs } from "../temp/songs";
import SongCard from "./SongCard";

export default function SongsSection({ className }: { className: string }) {
  const categories = ["lofi", "pop", "random"];

  return (
    <div
      className={cn("bg-indigo-400 px-6 py-2 flex flex-col gap-4", className)}
    >
      {categories.map((category) => (
        <div className="">
          <h2 className="text-base-100 text-xl mb-4">{category}</h2>
          <ul className="flex space-x-2">
            {allSongs
              .filter((s) => s.category === category)
              .map((song) => (
                <SongCard
                  key={song.name}
                  name={song.name}
                  artist={song.artist}
                  imageUrl={song.imageUrl}
                />
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
