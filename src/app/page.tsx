import Grid from "@/components/Grid";
import Hero from "@/components/Hero";
import RecentProject from "@/components/RecentProject";


export default function Home() {
  return (
    <main className="flex flex-col items-center justify-between bg-gradient-to-b from-[#000319] to-[#000319] mx-auto overflow-hidden relative">
    <div className="w-full">
       
      <Hero />
      <div className="md:px-24 px-3">
      <Grid/>
      <RecentProject/>
      </div>
      
    </div>
    </main>
  );
}
