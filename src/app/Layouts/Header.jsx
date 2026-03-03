import InfoBar from "@/app/components/Infobar";
import Navbar from "@/app/components/Navbar";

export default function Header() {
  return (
    <header className="w-full font-sans">
      {/* InfoBar sticky top */}
      <div className="sticky top-0 z-50">
        <InfoBar />
      </div>

      {/* Navbar sticky top, InfoBar ostida */}
      <div className="sticky top-[48px] lg:top-[56px] z-40 w-full bg-white">
        <Navbar />
      </div>
    </header>
  );
}