"use client";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { FaCopy } from "react-icons/fa";
import GridGlobe from "./GridGlobe";
import { BackgroundGradientAnimation } from "./GradientBg";
import { HoverBorderGradient } from "./hover-border-gradient";
import animationData from "@/data/confetti.json";
import Lottie from "lottie-react";
import Image from "next/image";

export const BentoGridItem = ({
  className,
  id,
  title,
  description,
  img,
  imgClassName,
  titleClassName,
  spareImg,
}: {
  className?: string;
  id: number;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  img?: string;
  imgClassName?: string;
  titleClassName?: string;
  spareImg?: string;
}) => {
  const [copied, setCopied] = useState(false);
  const [isClient, setIsClient] = useState(false); // Ensure isClient is inside BentoGridItem component
  const email = "Noumansdo737@gmail.com"; // Replace with your email

  const leftLists = ["ReactJS", "Bootstrap", "javascript"];
  const rightLists = ["NextJS", "Tailwindcss", "Typescript"];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // Hide animation after 2s
    } catch (err) {
      console.error("Failed to copy email:", err);
    }
  };

  useEffect(() => {
    setIsClient(true); // This ensures the component is only rendered client-side
  }, []);

  return (
    <div
      className={cn(
        "row-span-1 relative overflow-hidden rounded-3xl border border-white/[0.1] group/bento hover:shadow-xl transition duration-200 shadow-input justify-between flex flex-col space-y-4",
        className
      )}
      style={{
        background: "rgb(4,7,29)",
        backgroundColor:
          "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
      }}
    >
      <div className={`${id === 6 && "flex justify-center"} h-full`}>
        <div className="w-full h-full absolute">
          {img && (
            <Image
              src={img}
              alt={img}
              className={cn(imgClassName, "object-cover object-center ")}
              fill
              priority
            />
          )}
        </div>
        <div className={`absolute right-0 -bottom-5 ${id === 5 && "w-full opacity-80"}`}>
          {spareImg && (
            <Image
              src={spareImg}
              alt={spareImg}
              fill
              priority
              className="object-cover object-center w-full h-full"
            />
          )}
        </div>
        {id === 6 && (
          <BackgroundGradientAnimation>
            <div className="absolute z-50 inset-0 flex items-center justify-center text-white font-bold px-4 pointer-events-none text-3xl text-center md:text-4xl lg:text-7xl"></div>
          </BackgroundGradientAnimation>
        )}

        <div
          className={cn(
            titleClassName,
            "group-hover/bento:translate-x-2 transition duration-200 relative md:h-full min-h-40 flex flex-col px-5 p-5 lg:p-10"
          )}
        >
          <div className="font-sans font-extralight md:max-w-32 md:text-xs lg:text-base text-sm text-[#C1C2D3] z-10">
            {description}
          </div>

          <div className={`font-sans text-lg lg:text-xl max-w-96 font-bold z-10 text-white`}>
            {title}
          </div>

          {id === 2 && <GridGlobe />}

          {id === 3 && (
            <div className="flex gap-1 lg:gap-5 w-fit absolute -right-3 lg:-right-1">
              <div className="flex flex-col gap-3 md:gap-3">
                {leftLists.map((item, i) => (
                  <span key={i} className="lg:px-3 py-2 px-3 text-xs lg:text-base opacity-50 text-white lg:opacity-100 rounded-lg text-center bg-[#10132E]">
                    {item}
                  </span>
                ))}
              </div>
              <div className="flex flex-col gap-3 md:gap-3">
                {rightLists.map((item, i) => (
                  <span key={i} className="lg:px-3 py-2 px-3 text-xs lg:text-base opacity-50 text-white lg:opacity-100 rounded-lg text-center bg-[#10132E]">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
          
          {id === 6 && isClient && copied && (
            <div className="mt-5 relative flex justify-center items-center">
              <div className="absolute -top-30 z-10">
                <Lottie animationData={animationData} loop={false} style={{ height: 300, width: 300 }} />
              </div>

              <HoverBorderGradient className="cursor-pointer border" onClick={handleCopy}>
                <div className="flex items-center gap-2 relative">
                  <FaCopy size={16} className="text-white" />
                  <span className="text-white text-sm">Copy Email</span>
                </div>
              </HoverBorderGradient>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
