"use client";

import React from "react";
import { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const hangleLogoClick = () => {
    setActiveItem(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <>
      <div className="px-[8%] lg:x[12%] pt-15">
        <div className="p-5 rounded-2xl section-bg footer-bg border border-gray-400 overflow-hidden mb-4">
          <div className="flex flex-col lg:flex-row gap-5 p-0 md:p-8 ">
            <div className="w-full lg:w-1/2">
              <button
                onClick={hangleLogoClick}
                className="text-5xl Syne text-white drop-shadow-md cursor-pointer"
              >
                <span className="text-(--secondary)">Sabari Cards</span>
              </button>
                  <p className="text-gray-400 mt-5">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nemo sed
              totam distinctio, sint cum officia mollitia qui. In, officiis. Ab,
              laborum? Ullam ea illum dignissimos, recusandae iure et! Suscipit,
              exercitationem.
            </p>
            <div className="flex item-center gap-3 mt-8">
                <a href="#" className="hover:text-(--primary) w-10 h-10 flex item-center justify-center text-black p-2 transition-all duration-300">
                    <i className="bi bi-facebook"></i>
                </a>
                 <a href="#" className="hover:text-(--primary) w-10 h-10 flex item-center justify-center text-black p-2 transition-all duration-300">
                    <i className="bi bi-instagram"></i>
                </a>
                 <a href="#" className="hover:text-(--primary) w-10 h-10 flex item-center justify-center text-black p-2 transition-all duration-300">
                    <i className="bi bi-youtube"></i>
                </a>

            </div>
            </div>
         <div className="w-full lg:w-1/2">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 ">
<div>
    <h2 className="Syne text-2xl font-bold mb-5">Quick Links</h2>
    <div className="flex flex-col item-starts gap-2">
        <button className="footer-link text-lg text-gray-400 cursor-pointer hover:text-white transistion-all hover:translate-x-1 duration-300">
            <i className="ri-arrow-right-double-line text-(--primary)"></i> Home
        </button>
    </div>
</div>

          </div>
          </div>
          </div>

         
        </div>
      </div>
    </>
  );
}
