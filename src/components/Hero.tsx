import { Spotlight } from "./ui/Spotlight"
import { cn } from "@/lib/utils";
import { TextGenerateEffect } from "./ui/text-generate-effect";
import HoverImage from "./ui/hover-reactive-image";
import { HoverBorderGradient } from "./ui/hover-border-gradient";
import Link from "next/link";
import { FaLocationArrow } from "react-icons/fa6";

const Hero = () => {
  return (
    <div className="relative w-full overflow-hiddens">
       <Spotlight className="-top-40 -left-10  md:md-left-32 md:-top-20 h-screen" fill="white"/>
       <Spotlight className="top-10  -right-[60rem]  h-[90vh] w-[100vw]" fill="purple"/>
       <Spotlight className="top-28 left-80  h-[80vh]" fill="blue"/>
       <div className="flex  w-full">
      <div
        className={cn(
          "absolute inset-0 opacity-5",
          "[background-size:60px_60px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
         )}
      />
      {/* Radial gradient for the container to give a faded look */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-transparent [mask-image:radial-gradient(ellipse_at_center,transparent_10%,black)]"></div>
     
       
          <div className="container mx-auto px-4 pt-20">
          <div className="flex flex-wrap items-center">
          
            <div className="w-full md:w-1/2 md:text-left text-center  pe-2 justify-center items-center flex flex-col md:flex md:flex-col md:items-start">
              <h1 className="text-white font-bold text-3xl md:text-5xl">
                Nouman Ahmad
              </h1>
              <TextGenerateEffect
              className="md:text-left text-center mb-3 text-xl md:text-5xl"
              words="Front-End Developer specialized in React.js, Next.js. Passionate about building responsive, clean, and modern web interfaces." 
              />
            <Link href="/my-work">
    <HoverBorderGradient  className="rounded-lg flex justify-center items-center">
    <h3>Show My Work</h3>
    <FaLocationArrow className="ms-2 text-purple-400" size={18}/>
    </HoverBorderGradient>
     </Link>

            </div>
           
            <div className="w-full md:w-1/2 flex justify-center mt-5 md:mt-0">
            <HoverImage/>
            </div>
          </div>
        </div>
        
      
    </div>
    </div>
  )
}

export default Hero