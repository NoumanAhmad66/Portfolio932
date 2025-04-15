"use client"
import { projects } from "@/data";
import { FlipWords } from "./ui/flip-words";
import { FaLocationArrow } from "react-icons/fa6";
import { PinContainer } from "./ui/pin";
import Image from "next/image";

const RecentProject = () => {
    const words = ["Work", "Projects", "Websites", "Experiments" , "Showcase" ,"Solutions"];
  return (
     <div id="projects" className="pb-11 mb-3">
        <div className="flex justify-center items-center text-center">
      <div className="text-3xl sm:text-4xl font-normal text-white">
       Some Of My Recent
        <FlipWords words={words}/> 
      </div>
        </div>
      
      <div className="flex md:flex-wrap md:flex-row flex-col items-center justify-center  gap-x-[4.5rem] md:py-3 py-7 md:gap-y-0 gap-y-20">
        {projects.map((item) => (
          
          <div
            className="sm:h-[41rem] h-[24rem] lg:min-h-[32.5rem] flex items-center justify-center sm:w-[570px] md:w-[38vw]"
            key={item.id}
          >
            <PinContainer
              title="/ui.aceternity.com"
              href="https://twitter.com/mannupaaji"
            >
              <div className="relative flex items-center justify-center sm:w-[570px] md:w-[38vw] overflow-hidden sm:h-[40vh] h-[30vh] md:h-[21rem] mb-10 w-[80vw]">
                <div
                  className="relative w-full h-full overflow-hidden lg:rounded-t-2xl"
                  style={{ backgroundColor: "#13162D" }}
                >
                  
                  <Image src="/img/recentproj/bg.png" alt="bgimg"  fill priority  />
                </div>
                <Image
                  src={item.img}
                  alt="cover"
                  className="z-10 absolute bottom-0"
                  width={480}
                  height={470}
                  priority
                />
              </div>
               <div className="px-4">
              <h1 className="font-bold lg:text-2xl md:text-xl text-base line-clamp-1 text-white">
                {item.title}
              </h1>

              <p
                className="lg:text-xl lg:font-normal font-light text-sm line-clamp-2"
                style={{
                  color: "#BEC1DD",
                  margin: "1vh 0",
                }}
              >
                {item.des}
              </p>

              <div className="flex items-center justify-between mt-7 mb-3 md:flex-row flex-col">
                <div className="flex items-center">
                  {item.iconLists.map((icon, index) => (
                    <div
                      key={index}
                      className="border border-white/[.2] rounded-full bg-black lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center"
                      style={{
                        transform: `translateX(-${5 * index + 2}px)`,
                      }}
                    >
                      <Image src={icon} alt="icon5" className="p-2" 
                       fill
                       priority />
                    </div>
                  ))}
                </div>

                <div className="flex justify-center items-center ">
                  <h3 className="md:text-[16px] font-normal text-white">
                    Check Live Site 
                  </h3>
                  <FaLocationArrow className="ms-3" color="#CBACF9" />
                </div>
                </div>
              </div>
            </PinContainer>
          </div>
          
        ))}
      </div>
      
    
        </div>
  )
}

export default RecentProject