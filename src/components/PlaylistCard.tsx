import { useSearchStore } from "../store/SearchStore";
import type { TSongCollection } from "../temp/songs";

export default function PlaylistCard({
  collection,
}: {
  collection: TSongCollection;
}) {
  const setQuery = useSearchStore((state) => state.setQuery);

  return (
    <li
      className="list-row bg-base-300 cursor-pointer hover:bg-base-200 transition-colors"
      onClick={() => setQuery(collection.name)}
    >
      <div>
        <img
          className="size-10 rounded-box"
          alt="Tailwind CSS list item"
          src="https://img.daisyui.com/images/profile/demo/1@94.webp"
        />
      </div>
      <div>
        <div>{collection.name}</div>
        <div className="text-xs font-semibold opacity-60">
          Playlist • {collection.songs.length} Songs
        </div>
      </div>
    </li>
  );
}
