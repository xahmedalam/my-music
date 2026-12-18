import { cn } from "../lib/utils";
import { playlistSongCollections } from "../temp/songs";
import PlaylistCard from "./PlaylistCard";

export default function Sidebar({ className }: { className: string }) {
  return (
    <div
      className={cn(
        "bg-base-100 text-base-content px-2 py-2 border rounded-xl",
        className,
      )}
    >
      <h2 className="text-xl mb-4">Playlists</h2>
      <ul className="list rounded-box shadow-md space-y-1">
        {playlistSongCollections.map((collection) => (
          <PlaylistCard key={collection.id} collection={collection} />
        ))}
      </ul>
    </div>
  );
}
