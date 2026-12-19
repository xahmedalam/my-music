import { cn } from "../lib/utils";
import { useSearchStore } from "../store/SearchStore";
import { allSongCollections } from "../temp/songs";
import SongCard from "./SongCard";

export default function SongsSection({ className }: { className: string }) {
  const query = useSearchStore((state) => state.query);

  // console.log(query, !query);

  // If no search
  if (!query) {
    return (
      <div
        className={cn(
          "bg-base-100 text-base-content border rounded-xl px-6 py-2 flex flex-col gap-4 w-full",
          className,
        )}
      >
        {allSongCollections.map((collection) => (
          <div key={collection.id} className="">
            <h2 className="text-xl mb-4">{collection.name}</h2>
            <ul className="flex flex-wrap gap-2 lg:gap-4">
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

  // If search
  const filteredCollections = allSongCollections
    .map((collection) => {
      const songsWithIndex = collection.songs.map((song, songIndex) => ({
        song,
        songIndex,
      }));

      const filteredSongs = songsWithIndex.filter((song) => {
        const s = song.song;
        const searchText = `${s.name} ${s.artist} ${s.category}`.toLowerCase();
        // console.log(searchText)
        return searchText.includes(query.toLowerCase());
      });

      // console.log(songsWithIndex)
      // console.log(filteredSongs)

      if (filteredSongs.length === 0) return false;

      return { collection, filteredSongs };
    })
    .filter((collection) => collection !== false);

  // console.log(filteredCollections);

  return (
    <div
      className={cn(
        "bg-base-100 text-base-content border rounded-xl px-6 py-2 flex flex-col gap-4 w-full",
        className,
      )}
    >
      {filteredCollections.length === 0 ? (
        <p>No songs found</p>
      ) : (
        filteredCollections.map(({ collection, filteredSongs }) => (
          <div key={collection.id} className="">
            <h2 className="text-xl mb-4">{collection.name}</h2>
            <ul className="flex flex-wrap gap-2 lg:gap-4">
              {filteredSongs.map(({ song, songIndex }) => (
                <SongCard
                  key={song.id}
                  collection={collection}
                  songIndex={songIndex}
                />
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
}
