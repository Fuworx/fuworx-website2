"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useRef } from "react";

function Hero() {
  const header = useRef(null);
  const text = useRef(null);
  const but = useRef(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    const timeline = gsap.timeline();
    timeline
      .from(header.current, {
        opacity: 0,
        x: -100,
        duration: 1,
        ease: "power2.out",
      })
      .from(text.current, {
        opacity: 0,
        x: -100,
        duration: 0.5,
        ease: "power2.out",
      })
      .from(but.current, {
        opacity: 0,
        x: -100,
        duration: 0.5,
        ease: "power2.out",
      });
  });

  return (
    <>
      {/* IMPORTANT: hero wrapper must be relative */}
      <div className="relative w-full bg-[url(../public/Hero.png)] bg-cover bg-no-repeat bg-center bg-blend-multiply bg-black/50 md:bg-black/30 h-[900px]">

        {/* HERO CONTENT */}
        <div className="min-w-[200px] px-11 w-full mx-auto md:max-w-[1200px] flex justify-center items-center h-full">
          <div className="flex flex-col md:flex md:justify-center md:text-center">

            <div
              ref={header}
              className="md:leading-16 leading-14 text-5xl md:text-[45px] font-bold font-head text-white"
            >
              Reimagine Growth Through Digital Innovation
            </div>

            <div
              ref={text}
              className="text-[16px] md:text-[18px] py-2 text-white/95 md:max-w-[700px] mx-auto font-body"
            >
              We design intelligent, efficient, and customized IT systems that
              elevate how your business operates and grows.
            </div>

            <div ref={but} className="flex mt-4 md:justify-center">
              <div className="text-[#002366] bg-white/90 font-bold font-head cursor-pointer px-11 py-3 rounded-[50px] text-lg md:text-xl hover:scale-105 duration-200 ease-initial my-6">
                Transform with Fuworx
              </div>
            </div>

          </div>
        </div>

        {/* WAVE AT BOTTOM */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg
            className="block w-full h-[150px] md:h-[180px] lg:h-[200px]"
            viewBox="0 0 1440 320"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path
              fill="#ffffff"
              d="M0,288 
               C120,256 240,192 360,192 
               C480,192 600,256 720,256 
               C840,256 960,192 1080,192 
               C1200,192 1320,256 1440,288 
               L1440,320 
               L0,320 Z"
            />
          </svg>
        </div>

      </div>
    </>
  );
}

export default Hero;
