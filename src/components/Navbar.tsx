import { useSearchStore } from "../store/SearchStore";

export default function Navbar() {
  const setQuery = useSearchStore((state) => state.setQuery);

  return (
    <div className="navbar text-base-content container mx-auto">
      <div className="flex-1">
        <a
          className="btn btn-link text-xl text-base-content no-underline"
          onClick={() => setQuery("")}
        >
          My Music
        </a>
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Search"
          className="input w-24 md:w-auto"
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
    </div>
  );
}
