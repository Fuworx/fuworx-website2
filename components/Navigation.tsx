"use client";
import React, { useEffect, useRef, useState } from "react";
import Logo from "@/public/logo.jpg";
import { RxCross2, RxHamburgerMenu } from "react-icons/rx";
import { usePathname, useRouter } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Link from "next/link";

function Navigation() {
  const [open, setOpen] = useState(false);
  const [isVisible, setVisiable] = useState(true);
  const path = usePathname();

  const router = useRouter();

  const navigateToHome = () => {
    router.push("/");
  };

  useEffect(() => {
    let lastscroll = window.scrollY;
    const controllScrolling = () => {
      const currentScroll = window.scrollY;
      if (currentScroll > lastscroll && currentScroll > 50) {
        setVisiable(false);
        setOpen(false);
      } else {
        setVisiable(true);
      }

      lastscroll = currentScroll;
    };

    window.addEventListener("scroll", controllScrolling);

    return () => window.removeEventListener("scroll", controllScrolling);
  }, []);

  const toggleOpen = () => {
    setOpen(!open);
  };

  const mobileNav = useRef(null);

  const navitmes = useRef(null);
  const logo = useRef(null);

  useGSAP(() => {
    gsap.from(logo.current, {
      duration: 1,
      ease: "power2.out",
      x: -100,
    });
    gsap.from(navitmes.current, {
      duration: 1,
      delay: 0.3,
      ease: "power2.out",
      y: -100,
    });
  });
  const navbarItems = [
    { name: "About", link: "/about", active: false },
    { name: "Services", link: "/services", active: false },
    { name: "Product", link: "/product", active: false },
    { name: "Careers", link: "/careers", active: false },
  ];
  return (
    <div
      className={`w-full h-auto z-10 transition-transform duration-300 ease-linear top-0 fixed ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="flex px-5 py-3 border-b border-white/20 bg-white shadow-lg backdrop-blur-md mx-auto justify-between items-center lg:px-16">
        <div ref={logo} className="flex flex-row items-center gap-2">
          <img
            src={Logo.src}
            onClick={navigateToHome}
            alt="Logo"
            className="w-9 h-9 md:w-14 md:h-14 border-none"
          />
          <div className="uppercase text-black/70 flex flex-col font-body">
            <div className="font-bold text-[#0A1F44] text-xl lg:text-2xl">
              fuworx
            </div>
            <div className="tracking-[3px]">innovations</div>
          </div>
        </div>
        <div
          ref={navitmes}
          className={`hidden md:flex gap-4 md:gap-10 text-[#0A1F44]`}
        >
          {navbarItems.map((item, index) => (
            <Link
              key={index}
              href={item.link}
              className={`font-head font-semibold lg:text-[19px] text-[15px] hover:scale-110 hover:text-[#63C7B2] ease-linear uppercase duration-150 ${
                path === item.link ? "text-[#63C7B2]" : " "
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
        <div className="hidden md:block hover:scale-110 ease-linear duration-200 transition-all">
          <div className="bg-[#0A1F44] px-4 py-2 md:px-8 md:py-2 rounded-2xl">
            <div className="font-head text-[14px] md:text-[18px] font-bold">
              Contact
            </div>
          </div>
        </div>
        {open ? (
          <RxCross2
            color="black"
            onClick={toggleOpen}
            className="md:hidden ease-initial"
            size={25}
          />
        ) : (
          <RxHamburgerMenu
            color="black"
            onClick={toggleOpen}
            className="md:hidden ease-linear"
            size={25}
          />
        )}
      </div>
      <div
        ref={mobileNav}
        className={`lg:hidden ${
          open ? "block" : "hidden"
        } font-opensans font-light text-xl text-center py-8 bg-white rounded-b-2xl`}
      >
        <ul className="flex flex-col justify-center gap-5 text-right px-10 text-black">
          {navbarItems.map((item, index) => (
            <a
              key={index}
              href={`${item.link}`}
              className={`hover:text-[#002366] hover:scale-105 py-2 text-shadow-sm ease-initial duration-200 ${
                path === item.link ? "text-[#63C7B2]" : " "
              }`}
            >
              {item.name}
            </a>
          ))}
          <button className="bg-[#0A1F44] cursor-pointer text-white font-body items-center hover:scale-105 text-shadow-sm ease-initial duration-200 text-center shadow-2xl px-6 py-2 rounded-3xl">
            Contact
          </button>
        </ul>
      </div>
    </div>
  );
}

export default Navigation;
