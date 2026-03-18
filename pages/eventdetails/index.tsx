import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { Parallax } from "react-parallax";
import { Link } from "react-scroll";
import Navbar from '../../component/layout/Navbar';
import Preloader from '../../component/layout/preloader';
import Blog from '../../component/section-pages/Blog-no-title';
import Footer from '../../component/section-pages/footer';
import ScrollToTopBtn from '../../component/layout/ScrollToTop';
import { createGlobalStyle } from 'styled-components';
import PreSection from '../../component/section-pages/PreviousCollections';

const image1 = "../../img/background/2.webp";
import image2 from "../../public/img/svg/google_icon.svg";
import image3 from "../../public/img/svg/facebook_icon.svg";

const GlobalStyles = createGlobalStyle`
  .react-parallax-bgimage {
    transform: translate3d(-50%, 0, 0px) !important;
  }
  .h-100{
    height: 100vh !important;
  }
`;

export default function Home() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const loader = document.getElementById('mainpreloader');
      if (loader)
        setTimeout(() => {
          loader.classList.add("fadeOut");
          loader.style.display = 'none';
        }, 600)
    }
  }, []);
  return (
    <>
      <Head>
        <title>Playhost - Game Hosting Website Template</title>
        <link rel="icon" href="../img/icon.png" type="image/gif" sizes="16x16" />
      </Head>

      <GlobalStyles />

      {/* LOADER */}
      <div id='mainpreloader'>
        <Preloader />
      </div>

      {/* MENU */}
      <div className="home dark-scheme">
        <header id="header-wrap">
          <Navbar />
        </header>

        {/* section */}
        <Parallax className="" bgImage={image1} strength={5}>
          <div className="de-gradient-edge-top"></div>
          <div className="de-gradient-edge-bottom"></div>
          <section className="no-bg">
            {/* <div className="container z-9"> */}
              {/* <div className="row align-items-start"> */}
              <PreSection />
              {/* </div> */}
            {/* </div> */}
          </section>
        </Parallax>

        {/* footer */}
        <Footer />


      </div>
      <ScrollToTopBtn />
    </>
  )
}
