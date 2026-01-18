"use client";

import { useEffect, useRef, useState } from "react";
import CarouselCard from "./CarouselCard";
import SectionHeaders from "../layout/SectionHeaders";

export default function FoodCarousel() {
  const [menuItems, setMenuItems] = useState([]);
  useEffect(() => {
    fetch("/api/menu-items").then((res) => {
      res.json().then((menuItems) => setMenuItems(menuItems));
    });
  }, []);

  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -280,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 280,
      behavior: "smooth",
    });
  };

  return (
    <>
      <div className="text-center">
        <SectionHeaders subHeader={"Check Out"} mainHeader={"Our Menu"} />
      </div>
      <div className="relative w-full bg-transparent px-6 mb-20 py-4">
        <button
          onClick={scrollLeft}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-9 bg-white shadow rounded-full w-8 h-8 flex items-center justify-center"
        >
          ◀
        </button>

        {/* Carousel */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-hidden scroll-smooth"
        >
          {menuItems.map((item) => (
            <CarouselCard key={item._id} {...item} />
          ))}
        </div>

        <button
          onClick={scrollRight}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow rounded-full w-8 h-8 flex items-center justify-center"
        >
          ▶
        </button>
      </div>
    </>
  );
}
