"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

type Slide = {
  id: number;
  image: string;
  link: string;
};

const slides: Slide[] = [
  {
    id: 1,
    image: "https://i.ibb.co.com/LXxRv5zw/masud-vai1.jpg",
    link: "/course/details/prottaborton_5",
  },
  {
    id: 2,
    image: "https://i.ibb.co.com/5WLKrwXZ/all-subjects-p5-web-cover.jpg",
    link: "/course/details/hsc_physics",
  },
  {
    id: 3,
    image: "https://i.ibb.co.com/fVGmwzbf/masud-vai.png",
    link: "/courses",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="relative w-full h-[55vh] sm:h-[65vh] md:h-[75vh] lg:h-[85vh] overflow-hidden bg-black">
  {slides.map((slide, index) => (
    <div
      key={slide.id}
      className={`absolute inset-0 transition-opacity duration-700 ${
        index === current ? "opacity-100 z-10" : "opacity-0"
      }`}
    >
      <Link href={slide.link} className="block w-full h-full">
        <Image
          src={slide.image}
          alt="cover"
          fill
          sizes="100vw"
          className="object-cover object-top md:object-center"
        />
      </Link>

      {/* Optional overlay */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none" />
    </div>
  ))}

  {/* Controls */}
  <button
    onClick={prevSlide}
    className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 p-2 rounded-full"
  >
    ❮
  </button>

  <button
    onClick={nextSlide}
    className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 p-2 rounded-full"
  >
    ❯
  </button>

  {/* Indicators */}
  <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-30">
    {slides.map((_, index) => (
      <div
        key={index}
        onClick={() => setCurrent(index)}
        className={`w-3 h-3 rounded-full cursor-pointer ${
          current === index ? "bg-white" : "bg-white/50"
        }`}
      />
    ))}
  </div>
</section>
  );
}
