"use client";
import {
  useScroll,
  useTransform,
  motion,
  useMotionValueEvent,
  easeIn,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Page() {
  const [show, setShow] = useState(true);
  const [randomImage, setRandomImage] = useState(1);
  const [parallaxDistance, setParallaxDistance] = useState(900);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1.0], [0, parallaxDistance]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setRandomImage(Math.floor(Math.random() * 4) + 1);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const updateParallaxDistance = () => {
      setParallaxDistance(window.innerWidth < 640 ? 100 : 900);
    };

    updateParallaxDistance();
    window.addEventListener("resize", updateParallaxDistance);

    return () => window.removeEventListener("resize", updateParallaxDistance);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest > 0.9) setShow(false);
    else setShow(true);
  });

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: "100%" }}
        transition={{ duration: 3, ease: easeIn }}
        className="fixed flex items-center justify-center top-0 left-0 h-screen w-screen z-50 pointer-events-none"
      >
        <div className="h-screen w-screen bg-linear-to-b from-transparent to-black backdrop-blur-sm backdrop-saturate-200 blur-xl sm:blur-2xl" />
      </motion.div>
      <div className="fixed z-30 bottom-0 left-0 w-full flex items-center justify-center py-5">
        <motion.div
          animate={{
            opacity: show ? 1 : 0.2,
            filter: show ? "blur(0rem)" : "blur(1rem)",
            y: show ? 0 : 20,
            scale: show ? 1 : 0.8,
          }}
          transition={{ type: "spring", bounce: 0.3 }}
          className="w-sm p-0.5 rounded-full bg-black/70 border border-white/10 backdrop-blur-lg backdrop-invert backdrop-brightness-200 shadow-xl flex items-center justify-between flex-nowrap"
        >
          <p className="pl-3 opacity-50  font-medium">Contact me</p>
          <div className="flex items-center justify-center gap-0.5">
            <Link
              href="mailto:lntcu@duck.com"
              className="rounded-full bg-black/60 border border-white/10 border-t-white/20 backdrop-blur-md backdrop-invert backdrop-brightness-10  py-0.5 px-4 font-medium hover:border-white/20 active:scale-90 transition-all ease-in-out"
            >
              Email
            </Link>
          </div>
        </motion.div>
      </div>
      <motion.div
        style={{ y }}
        className="pt-50 w-lg max-sm:max-w-sm px-2 flex flex-col items-start jusitfy-center gap-20"
      >
        <div>
          <p className="font-semibold">Daniel Goh</p>
          <p className="font-medium text-white/70">Updated on 8 Mar 2026</p>
        </div>
        <p className="font-medium">
          I am a student and developer with a focus on building applications for
          iOS using Swift and developing web interfaces with React. I also spend
          time solving algorithmic problems through competitive programming.
        </p>
      </motion.div>
      <div className="relative -z-10">
        <div className="absolute z-10 top-0 left-0 h-full w-full bg-linear-to-b from-black to-black/10" />
        <Image
          src={`/${randomImage}.jpg`}
          width={2000}
          height={2000}
          alt="Background"
          className="object-cover"
        />
        <div className="absolute z-20 bottom-0 left-0 w-full flex items-center justify-center py-5">
          <div className="relative flex items-center justify-between w-lg max-sm:max-w-sm mx-2 border-t border-white/50 pt-1 px-1">
            <div className="absolute -z-10 top-0 left-0 w-full h-full bg-linear-to-b from-black/50 to-transparent blur-sm" />
            <p className=" font-medium">Daniel Goh</p>
            <p className="opacity-70  font-medium">2026</p>
          </div>
        </div>
      </div>
    </div>
  );
}
