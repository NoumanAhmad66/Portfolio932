"use client"; // if any of these components are client-only

import dynamic from "next/dynamic";

const Hero = dynamic(() => import("@/components/Hero"), { ssr: false });
const Grid = dynamic(() => import("@/components/Grid"), { ssr: false });
const RecentProject = dynamic(() => import("@/components/RecentProject"), { ssr: false });

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-between bg-gradient-to-b from-[#000319] to-[#000319] mx-auto overflow-hidden relative">
      <div className="w-full">
        <Hero />
        <div className="md:px-24 px-3">
          <Grid />
          <RecentProject />
        </div>
      </div>
    </main>
  );
}
