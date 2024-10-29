"use client";

import Image from "next/image";
import Link from "next/link";
import * as Icon from "@phosphor-icons/react/dist/ssr";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css/bundle";
import React from "react";

const SliderFive = () => {
  return (
    <>
      <div className="slider-block style-one">
        <div className="prev-arrow flex items-center justify-center">
          <Icon.CaretLeft className="text-white heading6" weight="bold" />
        </div>
        <div className="slider-main">
          <Swiper
            spaceBetween={3}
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
              delay: 6000,
            }}
          >
            <SwiperSlide>
              <div className="slider-item slider-first">
                <div className="bg-img">
                  <Image
                    src={"/images/slider/banner1.jpg"}
                    width={4000}
                    height={3000}
                    alt="bgslider"
                    priority={true}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="container">
                  <div className="text-content flex flex-col justify-between">
                    <div className="heading2">
                      <div className="relative overflow-hidden">
                        <span className="block relative overflow-hidden">
                          Invest the Future of
                        </span>
                        <span className="block absolute top-0 left-0 w-full h-full">
                          Invest the Future of
                        </span>
                      </div>
                      <div className="relative overflow-hidden">
                        <span className="block relative overflow-hidden">
                          Imigration with
                        </span>
                        <span className="block absolute top-0 left-0 w-full h-full">
                          Imigration with
                        </span>
                      </div>
                      <div className="relative overflow-hidden">
                        <span className=" text-blue block relative overflow-hidden">
                          Confidence
                        </span>
                        <span className=" text-blue block absolute top-0 left-0 w-full h-full">
                          Confidence
                        </span>
                      </div>
                    </div>
                    <div className="body2 mt-3text-dark">
                      Our platform offers secure and reliable investment <br />
                      opportunities in the rapidly growing world of Imigration.
                    </div>
                    <div className="button-block md:mt-10 mt-6">
                      <Link
                        className="button-main bg-blue text-white rounded-none"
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
                  <Image
                    src={"/images/slider/banner1.jpg"}
                    width={4000}
                    height={3000}
                    alt="bgslider"
                    priority={true}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="container">
                  <div className="text-content flex flex-col justify-between">
                    <div className="heading2">
                      <div className="relative overflow-hidden">
                        <span className="block relative overflow-hidden">
                          Empower Your
                        </span>
                        <span className="block absolute top-0 left-0 w-full h-full">
                          Empower Your
                        </span>
                      </div>
                      <div className="relative overflow-hidden">
                        <span className=" text-blue block relative overflow-hidden">
                          Financial Future
                        </span>
                        <span className=" text-blue block absolute top-0 left-0 w-full h-full">
                          Financial Future
                        </span>
                      </div>
                    </div>
                    <div className="body2 mt-3text-dark">
                      Our platform offers secure and reliable investment <br />
                      opportunities in the rapidly growing world of Imigration.
                    </div>
                    <div className="button-block md:mt-10 mt-6 rounded-none">
                      <Link
                        className="button-main bg-blue text-white"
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
                  <Image
                    src={"/images/slider/banner2.jpg"}
                    width={4000}
                    height={3000}
                    alt="bgslider"
                    priority={true}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="container">
                  <div className="text-content flex flex-col justify-between">
                    <div className="heading2">
                      <div className="relative overflow-hidden">
                        <span className="block relative overflow-hidden">
                          Immigration and
                        </span>
                        <span className="block absolute top-0 left-0 w-full h-full">
                          Immigration and
                        </span>
                      </div>
                      <div className="relative overflow-hidden">
                        <span className="block relative overflow-hidden">
                          Visa Consultation
                        </span>
                        <span className="block absolute top-0 left-0 w-full h-full">
                          Visa Consultation
                        </span>
                      </div>
                      <div className="relative overflow-hidden">
                        <span className=" text-blue block relative overflow-hidden">
                          Seamless Transactions
                        </span>
                        <span className=" text-blue block absolute top-0 left-0 w-full h-full">
                          Seamless Transactions
                        </span>
                      </div>
                    </div>
                    <div className="body2 mt-3text-dark">
                      Trust us to help you navigate the complex landscape and{" "}
                      <br />
                      achieve your financial goals with peace of mind.
                    </div>
                    <div className="button-block md:mt-10 mt-6">
                      <Link
                        className="button-main bg-blue text-white"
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
          <Icon.CaretRight className="text-white heading6" weight="bold" />
        </div>
      </div>
    </>
  );
};

export default SliderFive;
