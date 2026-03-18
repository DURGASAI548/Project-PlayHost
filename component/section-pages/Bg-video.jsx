import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
const gsap = dynamic(() => import("gsap"), { ssr: false });

// gsap.registerPlugin(ScrollTrigger)
import styles from "../../styles/Bg-video.module.css";

const BgVideo = () => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      const { default: gsap } = require("gsap");
      const { ScrollTrigger } = require("gsap/ScrollTrigger");

      gsap.registerPlugin(ScrollTrigger);
      gsap.to(`.${styles.protest_revolution_regular}`, {
        scrollTrigger: {
          trigger: `.${styles.protest_revolution_regular}`,
          start: "top top",
          end: "top -50%",
          markers: false,
          pin: true,
          scrub: true,
          pinSpacing: false,
          onUpdate: (self) => {
            const progress = self.progress;

            // Logic for changing font family based on scroll progress
            if (progress <= 0.1) {
              gsap.set(`.${styles.protest_revolution_regular}`, {
                fontFamily: "Protest Revolution",
              });
            } else if (progress > 0.1 && progress <= 0.2) {
              gsap.set(`.${styles.protest_revolution_regular}`, {
                fontFamily: "Great Vibes",
              });
            } else if (progress > 0.2 && progress <= 0.3) {
              gsap.set(`.${styles.protest_revolution_regular}`, {
                fontFamily: "Creepster",
              });
            } else if (progress > 0.3 && progress <= 0.4) {
              gsap.set(`.${styles.protest_revolution_regular}`, {
                fontFamily: "Gloria Hallelujah",
                opacity: 1,
              });
            } else if (progress > 0.4 && progress <= 0.5) {
              gsap.set(`.${styles.protest_revolution_regular}`, {
                fontFamily: "Faster One",
                opacity: 0.9,
              });
            } else if (progress > 0.5 && progress <= 0.6) {
              gsap.set(`.${styles.protest_revolution_regular}`, {
                fontFamily: "Monoton",
                opacity: 0.8,
              });
            } else if (progress > 0.6 && progress <= 0.7) {
              gsap.set(`.${styles.protest_revolution_regular}`, {
                fontFamily: "Rampart One",
                opacity: 0.6,
              });
            } else if (progress > 0.7 && progress <= 0.8) {
              gsap.set(`.${styles.protest_revolution_regular}`, {
                fontFamily: "Matemasie",
                opacity: 0.4,
              });
            } else if (progress > 0.8 && progress <= 0.9) {
              gsap.set(`.${styles.protest_revolution_regular}`, {
                fontFamily: "Rye",
                opacity: 0.2,
              });
            } else if (progress > 0.9) {
              gsap.set(`.${styles.protest_revolution_regular}`, {
                fontFamily: "Knewave",
                opacity: 0,
              });
            }
          },
        },
      });
      gsap.to(`.${styles.video}`, {
        scrollTrigger: {
          trigger: `.${styles.video}`,
          start: "top top",
          end: "top -50%",
          markers: false,
          pin: true,
          scrub: true,
          pinSpacing:false
        },
      }); 
    }
  }, []);
  return (
    <div className={styles.videoContainer}>
      <video
        src="/video/comp 3.mp4"
        autoPlay
        loop
        muted
        className={`${styles.video} `}
      />
      <h1 className={`${styles.protest_revolution_regular} ${styles.video}`}>Colours 2k25</h1>

    </div>
  );
};

export default BgVideo;
