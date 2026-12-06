import { cn } from "../lib/utils";
import PlaylistCard from "./PlaylistCard";

export default function Sidebar({ className }: { className: string }) {
  return (
    <div className={cn("bg-amber-400 px-2 py-2", className)}>
      <h2 className="text-base-100 text-xl mb-4">Your Library</h2>
      <ul className="list rounded-box shadow-md space-y-1">
        {Array.from({ length: 5 }, (_, i) => (
          <PlaylistCard key={`playlist-${i}`} />
        ))}
      </ul>
    </div>
  );
}
