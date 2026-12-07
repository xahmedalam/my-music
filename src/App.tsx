import Sidebar from "./components/Sidebar";
import SongsSection from "./components/SongsSection";

export default function App() {
  return (
    <main className="w-full container mx-auto min-h-[80vh] bg-green-400 flex flex-col lg:flex-row">
      <Sidebar className="w-full lg:w-100 h-full" />
      <SongsSection className="overflow-hidden" />
    </main>
  );
}
