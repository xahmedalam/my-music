import Sidebar from "./components/Sidebar";
import SongsSection from "./components/SongsSection";

export default function App() {
  return (
    <main className="w-full container mx-auto bg-green-400 flex flex-col lg:flex-row overflow-auto lg:overflow-hidden">
      <Sidebar className="w-full lg:w-100 lg:overflow-auto" />
      <SongsSection className="lg:overflow-auto" />
    </main>
  );
}
