import type { TSong } from "../temp/songs";

export default function SongCard({
  name,
  artist,
  imageUrl,
}: Omit<TSong, "songUrl" | "category">) {
  return (
    <li className="card bg-base-100 w-fit shadow-sm">
      <figure>
        <img className="aspect-square size-52" src={imageUrl} alt="Shoes" />
      </figure>
      <div className="card-body p-4">
        <h2 className="card-title">{name}</h2>
        <p>{artist}</p>
      </div>
    </li>
  );
}
