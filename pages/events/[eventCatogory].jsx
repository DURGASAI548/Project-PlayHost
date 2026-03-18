import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { Parallax } from "react-parallax";
import { Link } from "react-scroll";
import Navbar from '../../component/layout/Navbar';
import Preloader from '../../component/layout/preloader';
import SwiperComponent from '../../component/section-pages/slider-home';
import Section1 from '../../component/section-pages/section-1';
import Section2 from '../../component/section-pages/section-2';
import Reviews from '../../component/section-pages/CustomerReviews';
import Contact from '../../component/section-pages/contact';
import Servers from '../../component/section-pages/Server';
import Collection from '../../component/section-pages/Collection';
import Help from '../../component/section-pages/help';
import Download from '../../component/section-pages/Download';
import Payment from '../../component/section-pages/Payment';
import Footer from '../../component/section-pages/footer';
import ScrollToTopBtn from '../../component/layout/ScrollToTop';
import { createGlobalStyle } from 'styled-components';
import InnerEvents from "../../component/section-pages/InnerEvents"
import InnerEvents2 from "../../component/section-pages/InnerEvents2"
import { useRouter } from "next/router";

const image1 ="../img/background/3.webp";
const image2 ="./img/background/2.webp";

const GlobalStyles = createGlobalStyle`
  .navbar-brand .imginit{
      display: block ;
    }
    .navbar-brand .imgsaly{
      display: none !important;
    }
`;

export default function Home() {
  const router = useRouter();
  const { eventCatogory } = router.query;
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
      <link rel="icon" href="./img/icon.png" type="image/gif" sizes="16x16"/>
    </Head>

    <GlobalStyles/>

    {/* LOADER */}
    <div id='mainpreloader'>
      <Preloader/>
    </div>

    {/* MENU */}
    <div className="home dark-scheme">
      <header id="header-wrap">
         <Navbar />
      </header>

      {/* slider */}
      
    
      {/* section 8 */}
      {/* <section className="">
        <Payment/>
      </section> */}
      <section className="">
        <div className="container">
          <div className="row">
              <div className="col-lg-12">
                  <div className="subtitle mb-3"
                  data-aos="fade-up"
                  data-aos-delay="0"
                  data-aos-duration="600"
                  data-aos-easing="ease"
                  data-aos-once="true">Testimonials</div>
                  <h2 className="mb20"
                  data-aos="fade-up"
                  data-aos-delay="150"
                  data-aos-duration="600"
                  data-aos-easing="ease"
                  data-aos-once="true">Events / {eventCatogory} </h2>
              </div>
          </div>
        </div>
        <InnerEvents2 />
      </section>

      {/* footer */}
      <Footer/>


    </div>
    <ScrollToTopBtn />
    </>
  )
}
