import React from "react";
import Link from "next/link";
import { Parallax } from "react-parallax";
import Image from "next/image";
import { useEffect } from "react";
import Aos from "aos";
import "aos/dist/aos.css";

const collection = () => {
  useEffect(() => {
    Aos.init({
      easing: "ease-out-cubic",
      once: true,
      offset: 50,
    });
  }, []);
  const Image_Info = [
    {
      EventCatogery: "Culturals",
      EventData: [
        {
          ImageURL: "http://localhost:3000/img/covers/1.webp",
          EventName: "Singing (Solo)",
        },
        {
          ImageURL: "http://localhost:3000/img/covers/2.webp",
          EventName: "Instrumental",
        },
        {
          ImageURL: "http://localhost:3000/img/covers/3.webp",
          EventName: "Dance (Solo)",
        },
        {
          ImageURL: "http://localhost:3000/img/covers/4.webp",
          EventName: "Dance (Group)",
        },
        
      ],
    },
    {
      EventCatogery: "Sports",
      EventData: [
        {
          ImageURL: "http://localhost:3000/img/covers/1.webp",
          EventName: "Athletics (Men & Women)",
        },
        {
          ImageURL: "http://localhost:3000/img/covers/2.webp",
          EventName: "Games",
        },
      ],
    },
    {
      EventCatogery: "Others",
      EventData: [
        {
          ImageURL: "http://localhost:3000/img/covers/1.webp",
          EventName: "Regional",
        },
        {
          ImageURL: "http://localhost:3000/img/covers/2.webp",
          EventName: "Non-Regional",
        },
      ],
    },
  ];
  return (
    <div className="container">
      {Image_Info.map((ele, index) => {
        return (
          <div className="row">
            <div className="col-md-6">
              <u><h2
                className="wow fadeInUp"
                data-aos="fade-up"
                data-aos-delay="150"
                data-aos-duration="600"
                data-aos-easing="ease"
              >
                {ele.EventCatogery} Events
              </h2></u>
              {/* <div className="spacer-20"></div> */}
            </div>
            <div className="row g-4 sequence mb-5">
              {ele.EventData.map((item, itemindex) => {
                return (
                  <div className="col-lg-3 col-md-6 gallery-item">
                    <div
                      className="de-item wow"
                      data-aos="fade-left"
                      data-aos-delay="0"
                      data-aos-duration="600"
                      data-aos-easing="ease"
                      data-aos-once="true"
                    >
                      <div className="d-overlay">
                        <div className="d-label">{ele.EventCatogery}</div>
                        <div className="d-text d-flex justify-content-center flex-column">
                          <h4 className="text-wrap">{item.EventName}</h4>
                          {/* <p className="d-price">
                            Starting at <span className="price">$14.99</span>
                          </p> */}
                          <Link className="btn-main btn-fullwidth" href={`events/${item.EventName}`}>
                            Check Out
                          </Link>
                        </div>
                      </div>
                      <img src={item.ImageURL} className="img-fluid " alt="" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
      {/* <div className="row">
              <div className="col-md-6">
                  
                  <h2 className="wow fadeInUp" data-aos="fade-up"
                  data-aos-delay="150"
                  data-aos-duration="600"
                  data-aos-easing="ease">Game Collection</h2>
                  <div className="spacer-20"></div>
              </div>
              
            </div>
            <div className="row g-4 sequence">
 
            <div className="col-lg-3 col-md-6 gallery-item">
                <div className="de-item wow"
                    data-aos="fade-left"
                                    data-aos-delay="0"
                                    data-aos-duration="600"
                                    data-aos-easing="ease"
                                    data-aos-once="true">
                    <div className="d-overlay">
                        <div className="d-label">
                            20% OFF
                        </div>
                        <div className="d-text">
                            <h4>Thunder and City</h4>
                            <p className="d-price">Starting at <span className="price">$14.99</span></p>
                            <Link className="btn-main btn-fullwidth" href="#">Order Now</Link>
                        </div>
                    </div>
                    <Image src={image1}  className="img-fluid " alt=""/>
                    
                </div>
            </div>
 
            <div className="col-lg-3 col-md-6 gallery-item">
                <div className="de-item wow"
                    data-aos="fade-left"
                                    data-aos-delay="150"
                                    data-aos-duration="600"
                                    data-aos-easing="ease"
                                    data-aos-once="true">
                    <div className="d-overlay">
                        <div className="d-label">
                            20% OFF
                        </div>
                        <div className="d-text">
                            <h4>Mystic Racing Z</h4>
                            <p className="d-price">Starting at <span className="price">$14.99</span></p>
                            <Link className="btn-main btn-fullwidth" href="#">Order Now</Link>
                        </div>
                    </div>
                    <Image src={image2}  className="img-fluid " alt=""/>
                </div>
            </div>
 
            <div className="col-lg-3 col-md-6 gallery-item">
                <div className="de-item wow"
                    data-aos="fade-left"
                                    data-aos-delay="300"
                                    data-aos-duration="600"
                                    data-aos-easing="ease"
                                    data-aos-once="true">
                    <div className="d-overlay">
                        <div className="d-label">
                            20% OFF
                        </div>
                        <div className="d-text">
                            <h4>Silent Wrath</h4>
                            <p className="d-price">Starting at <span className="price">$14.99</span></p>
                            <Link className="btn-main btn-fullwidth" href="#">Order Now</Link>
                        </div>
                    </div>
                    <Image src={image3}  className="img-fluid " alt=""/>
                </div>
            </div>
 
            <div className="col-lg-3 col-md-6 gallery-item">
                <div className="de-item wow"
                    data-aos="fade-left"
                                    data-aos-delay="450"
                                    data-aos-duration="600"
                                    data-aos-easing="ease"
                                    data-aos-once="true">
                    <div className="d-overlay">
                        <div className="d-label">
                            20% OFF
                        </div>
                        <div className="d-text">
                            <h4>Funk Dungeon</h4>
                            <p className="d-price">Starting at <span className="price">$14.99</span></p>
                            <Link className="btn-main btn-fullwidth" href="#">Order Now</Link>
                        </div>
                    </div>
                    <Image src={image4}  className="img-fluid " alt=""/>
                </div>
            </div>
 
            <div className="col-lg-3 col-md-6 gallery-item">
                <div className="de-item wow"
                    data-aos="fade-left"
                                    data-aos-delay="0"
                                    data-aos-duration="600"
                                    data-aos-easing="ease"
                                    data-aos-once="true">
                    <div className="d-overlay">
                        <div className="d-label">
                            20% OFF
                        </div>
                        <div className="d-text">
                            <h4>Galactic Odyssey</h4>
                            <p className="d-price">Starting at <span className="price">$14.99</span></p>
                            <Link className="btn-main btn-fullwidth" href="#">Order Now</Link>
                        </div>
                    </div>
                    <Image src={image5}  className="img-fluid " alt=""/>
                </div>
            </div>
 
            <div className="col-lg-3 col-md-6 gallery-item">
                <div className="de-item wow"
                    data-aos="fade-left"
                                    data-aos-delay="150"
                                    data-aos-duration="600"
                                    data-aos-easing="ease"
                                    data-aos-once="true">
                    <div className="d-overlay">
                        <div className="d-label">
                            20% OFF
                        </div>
                        <div className="d-text">
                            <h4>Warfare Legends</h4>
                            <p className="d-price">Starting at <span className="price">$14.99</span></p>
                            <Link className="btn-main btn-fullwidth" href="#">Order Now</Link>
                        </div>
                    </div>
                    <Image src={image6}  className="img-fluid " alt=""/>
                </div>
            </div>
 
            <div className="col-lg-3 col-md-6 gallery-item">
                <div className="de-item wow"
                    data-aos="fade-left"
                                    data-aos-delay="300"
                                    data-aos-duration="600"
                                    data-aos-easing="ease"
                                    data-aos-once="true">
                    <div className="d-overlay">
                        <div className="d-label">
                            20% OFF
                        </div>
                        <div className="d-text">
                            <h4>Raceway Revolution</h4>
                            <p className="d-price">Starting at <span className="price">$14.99</span></p>
                            <Link className="btn-main btn-fullwidth" href="#">Order Now</Link>
                        </div>
                    </div>
                    <Image src={image7}  className="img-fluid " alt=""/>
                </div>
            </div>
 
            <div className="col-lg-3 col-md-6 gallery-item sandbox">
                <div className="de-item wow"
                    data-aos="fade-left"
                                    data-aos-delay="450"
                                    data-aos-duration="600"
                                    data-aos-easing="ease"
                                    data-aos-once="true">
                    <div className="d-overlay">
                        <div className="d-label">
                            20% OFF
                        </div>
                        <div className="d-text">
                            <h4>Starborne Odyssey</h4>
                            <p className="d-price">Starting at <span className="price">$14.99</span></p>
                            <Link className="btn-main btn-fullwidth" href="#">Order Now</Link>
                        </div>
                    </div>
                    <Image src={image8} className="img-fluid" alt=""/>
                </div>
            </div>
 
            </div> */}
    </div>
  );
};

export default collection;
