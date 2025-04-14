// components/HeroImage.tsx
"use client";

import React from "react";
import Tilt from "react-parallax-tilt";
import Image from "next/image";
import logo from "@/../public/logo.png"; // ⬅️ Replace with your image path in public folder

const HoverImage = () => {
  return (
    <div className="flex justify-center items-center w-full h-full">
      <Tilt
        perspective={1000}
        glareEnable={true}
        glareMaxOpacity={0}
        scale={1.05}
        transitionSpeed={1000}
        className="rounded-xl shadow-xl"
      >
        <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px]">
          <Image
            src={logo} // ⬅️ Replace with your image path in public folder
            alt="Nouman Ahmad"
            fill
            className="object-contain rounded-xl drop-shadow-[1px_1px_20px_rgba(255,255,255,0.6)] "
          />
        </div>
      </Tilt>
    </div>
  );
};

export default HoverImage;
