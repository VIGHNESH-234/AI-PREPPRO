import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#0e0e1c] via-[#161628] to-[#1c1c3b] text-white px-6 py-12">
      <div className="flex flex-col md:flex-row items-center justify-between max-w-6xl w-full gap-10">
        {/* Left: Text */}
        <div className="text-center md:text-left max-w-xl">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4 tracking-wide text-[#00d9ff] drop-shadow-lg">
            AI-PREPRO
          </h2>
          <p className="text-lg md:text-xl text-gray-300 mb-8">
            Engineering precision meets AI performance.<br /> Experience the AI Interview and Upgrade your Skill to Next Level with Us.
          </p>
          <a href="/sign-in?redirect_url=/dashboard">
            <Button className="px-8 py-4 text-lg rounded-full bg-[#00d9ff] text-black font-semibold shadow-xl hover:scale-105 hover:bg-[#00c0e6] transition-all duration-300 ease-in-out">
              JOIN US
            </Button>
          </a>
        </div>

        {/* Right: Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <Image
            src="/ai.jpg" // Replace with your actual image path inside public/
            alt="/ai.jpg"
            width={500}
            height={500}
            className="rounded-lg shadow-2xl object-contain"
          />
        </div>
      </div>
    </div>
  );
}
