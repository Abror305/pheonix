import InfoBar from "@/app/components/Infobar";
import Navbar from "@/app/components/Navbar";

export default function Header() {
  return (
    <header className="w-full  font-sans">
      {/* InfoBar full width background */}
      <InfoBar />

      {/* Navbar container max width + center */}
      <div className=" w-full mx-auto ">
        <Navbar />
      </div>
    </header>
  );
}