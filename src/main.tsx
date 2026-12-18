import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import Navbar from "./components/Navbar.tsx";
import AudioPlayer from "./components/AudioPlayer.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="h-screen grid grid-rows-[4.375rem_1fr_5.625rem] mx-auto">
      <Navbar />
      <App />
      <AudioPlayer />
    </div>
  </StrictMode>,
);
