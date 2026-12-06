import { cn } from "../lib/utils";

export default function SongsSection({ className }: { className: string }) {
  return <div className={cn("bg-indigo-400", className)}>Songs</div>;
}
