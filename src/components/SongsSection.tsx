import { cn } from "../lib/utils";
import { allSongCollections } from "../temp/songs";
import SongCard from "./SongCard";

export default function SongsSection({ className }: { className: string }) {
  return (
    <div
      className={cn("bg-indigo-400 px-6 py-2 flex flex-col gap-4", className)}
    >
      {allSongCollections.map((collection) => (
        <div key={collection.id} className="">
          <h2 className="text-base-100 text-xl mb-4">{collection.name}</h2>
          <ul className="flex space-x-2">
            {collection.songs.map((song, index) => (
              <SongCard
                key={song.id}
                collection={collection}
                songIndex={index}
              />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
