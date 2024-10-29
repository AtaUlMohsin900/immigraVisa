"use client";

import Image from "next/image";
import Link from "next/link";
import * as Icon from "@phosphor-icons/react/dist/ssr";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css/bundle";
import React from "react";

const SliderOne = () => {
  return (
    <>
      <div className="slider-block style-one">
        <div className="prev-arrow flex items-center justify-center">
          <Icon.CaretLeft
            className="text-white text-opacity-40 heading6"
            weight="bold"
          />
        </div>
        <div className="slider-main">
          <Swiper
            spaceBetween={1}
            slidesPerView={1}
            navigation={{
              prevEl: ".prev-arrow",
              nextEl: ".next-arrow",
            }}
            loop={true}
            pagination={{ clickable: true }}
            speed={400}
            modules={[Pagination, Autoplay, Navigation]}
            className="h-full relative"
            autoplay={{
              delay: 20000,
            }}
          >
            <SwiperSlide>
              <div className="slider-item slider-first ">
                <div className="bg-img">
                  <div className="absolute inset-0 bg-gradient-to-r from-black/85 to-transparent"></div>
                  <Image
                    src={"/images/slider/banner3.jpeg"}
                    width={4000}
                    height={3000}
                    alt="bgslider"
                    priority={true}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="container text-white  ">
                  <div className="text-content flex-columns-between ">
                    <div className="heading2">
                      <div className="relative overflow-hidden">
                        <span className="Playfair relative overflow-hidden ">
                          Immigration &
                        </span>
                        <span className="Playfair absolute top-0 left-0 w-full h-full">
                          Immigration &{" "}
                        </span>
                      </div>
                      <div className="relative overflow-hidden">
                        <span className="block relative overflow-hidden">
                          Visa Consulting{" "}
                        </span>
                        <span className="block absolute top-0 left-0 w-full h-full">
                          Visa Consulting{" "}
                        </span>
                      </div>
                      <div className="relative overflow-hidden">
                        <span className=" text-blue block relative overflow-hidden">
                          Here...{" "}
                        </span>
                        <span className=" text-blue block absolute top-0 left-0 w-full h-full">
                          Here...{" "}
                        </span>
                      </div>
                    </div>
                    <div className="animate-move-top-to-bottom animate-duration-2s body2 mt-3 text-white">
                      Start your journey with high professional skilled <br />
                      people in new land.
                    </div>

                    <div className="button-block md:mt-10 mt-6">
                      <Link
                        className="button-main bg-dark-blue text-[#272c3f]"
                        href="/service/service-one"
                      >
                        DISCOVER MORE
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="slider-item slider-second">
                <div className="bg-img">
                  <div className="absolute inset-0 bg-gradient-to-r from-black/85 to-transparent"></div>
                  <Image
                    src={"/images/slider/banner1.png"}
                    width={4000}
                    height={3000}
                    alt="bgslider"
                    priority={true}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="container text-white">
                  <div className="text-content flex-columns-between">
                    <div className="heading2">
                      <div className="relative overflow-hidden">
                        <span className="block relative overflow-hidden">
                          Study in{" "}
                        </span>
                        <span className="block absolute top-0 left-0 w-full h-full">
                          Study in{" "}
                        </span>
                      </div>
                      <div className="relative overflow-hidden">
                        <span className="block relative overflow-hidden">
                          recognized{" "}
                        </span>
                        <span className="block absolute top-0 left-0 w-full h-full">
                          recognized{" "}
                        </span>
                      </div>
                      <div className="relative overflow-hidden">
                        <span className=" text-blue block relative overflow-hidden">
                          universities...{" "}
                        </span>
                        <span className=" text-blue block absolute top-0 left-0 w-full h-full">
                          universities...{" "}
                        </span>
                      </div>
                    </div>
                    <div className="body2 mt-3text-dark">
                      Our platform offers secure and reliable visa process{" "}
                      <br />
                      in the rapidly growing world of Immigration.
                    </div>
                    <div className="button-block md:mt-10 mt-6">
                      <Link
                        className="button-main bg-[#c0b596] text-white"
                        href="/service/service-one"
                      >
                        DISCOVER MORE
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="slider-item slider-third">
                <div className="bg-img">
                  <div className="absolute inset-0 bg-gradient-to-r from-black/85 to-transparent"></div>
                  <Image
                    src={"/images/slider/banner2.jpg"}
                    width={4000}
                    height={3000}
                    alt="bgslider"
                    priority={true}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="container text-white">
                  <div className="text-content flex-columns-between">
                    <div className="heading2">
                      <div className="relative overflow-hidden">
                        <span className="block relative overflow-hidden">
                          Let&apos;s Plan the{" "}
                        </span>
                        <span className="block absolute top-0 left-0 w-full h-full">
                          Let&apos;s Plan the{" "}
                        </span>
                      </div>
                      <div className="relative overflow-hidden">
                        <span className="block relative overflow-hidden">
                          trip of your
                        </span>
                        <span className="block absolute top-0 left-0 w-full h-full">
                          trip of your
                        </span>
                      </div>
                      <div className="relative overflow-hidden">
                        <span className="text-blue block relative overflow-hidden">
                          dreams...{" "}
                        </span>
                        <span className="text-blue block absolute top-0 left-0 w-full h-full">
                          dreams...{" "}
                        </span>
                      </div>
                    </div>
                    <div className="body2 mt-3text-dark">
                      Trust us to help you fastest Immigration process and{" "}
                      <br />
                      achieve your future goals with peace of mind.
                    </div>
                    <div className="button-block md:mt-10 mt-6">
                      <Link
                        className="button-main bg-blue text-[#272c3f]"
                        href="/service/service-one"
                      >
                        DISCOVER MORE
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
        <div className="next-arrow flex items-center justify-center">
          <Icon.CaretRight
            className="text-white text-opacity-40 heading6"
            weight="bold"
          />
        </div>
      </div>
    </>
  );
};


export default SliderOne;
