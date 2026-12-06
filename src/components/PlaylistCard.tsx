export default function PlaylistCard() {
  return (
    <li className="list-row bg-base-100 cursor-pointer">
      <div>
        <img
          className="size-10 rounded-box"
          alt="Tailwind CSS list item"
          src="https://img.daisyui.com/images/profile/demo/1@94.webp"
        />
      </div>
      <div>
        <div>Liked Songs</div>
        <div className="text-xs font-semibold opacity-60">
          Playlist • 7 Songs
        </div>
      </div>
    </li>
  );
}
