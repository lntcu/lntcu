"use client";
import {
  useScroll,
  useTransform,
  motion,
  useMotionValueEvent,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Page() {
  const [show, setShow] = useState(true);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1.0], [0, 200]);
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest > 0.9) setShow(false);
    else setShow(true);
  });

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <div className="fixed z-30 bottom-0 left-0 w-full flex items-center justify-center py-5">
        <motion.div
          animate={{
            opacity: show ? 1 : 0,
            filter: show ? "blur(0rem)" : "blue(1rem)",
            scale: show ? 1 : 0.9,
            y: show ? 0 : 10,
          }}
          transition={{ duration: 0.2, bounce: 0.3 }}
          className="p-0.5 rounded-full bg-radial from-black/20 to-black/30 border border-black/30 backdrop-blur-xs backdrop-saturate-200 shadow-xl flex items-center justify-between w-xs"
        >
          <p className="pl-3">Contact me</p>
          <div className="flex items-center justify-center gap-0.5">
            <Link
              href="mailto:lntcu@duck.com"
              className="rounded-full bg-radial from-black/10 to-black/20 border border-black/20 backdrop-blur-xs backdrop-saturate-200  py-0.5 px-4"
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
          <p className="font-medium text-lg">Daniel Goh</p>
          <p className="font-medium opacity-70">Updated on 2 Nov</p>
        </div>
        <p>
          I am a student and developer. Focusing on web development with React
          and NextJS, and app development for iOS and VisionOS using Swift.
          Occasionally also cybersecurity through CTF.
        </p>
      </motion.div>
      <div className="relative -z-10">
        <div className="absolute z-10 top-0 left-0 h-full w-full bg-linear-to-b from-black from-20% to-black/20" />
        <Image
          src="/1.jpg"
          width={2000}
          height={2000}
          alt="Background"
          className="max-sm:h-250 object-cover"
        />
        <div className="absolute z-20 bottom-0 left-0 w-full flex items-center justify-center py-5">
          <div className="flex items-center justify-between w-lg max-sm:max-w-sm mx-2 border-t border-white/50 pt-2">
            <p className="opacity-70 font-medium">Daniel Goh</p>
            <p className="opacity-70 font-medium">2025</p>
          </div>
        </div>
      </div>
    </div>
  );
}
