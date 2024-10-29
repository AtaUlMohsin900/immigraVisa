import React from "react";
import Image from "next/image";
import Link from "next/link";
import * as Icon from "@phosphor-icons/react/dist/ssr";

const SliderTwo = () => {
  return (
    <div className="slider-block style-two">
      <div className="slider-main">
        <div className="slider-item">
          <div className="container">
            <div className="text-content flex flex-col justify-between gap-y-10">
              <div className="title">
                <div className="heading2 animate__animated animate__fadeInLeft animate__delay-0-2s">
                  Begin Your Canadian
                  <br /> Dream with Us
                </div>
                <div className="body2text-dark mt-4 animate__animated animate__fadeInLeft animate__delay-0-8s">
                  Welcome to our Canada Immigration Services webpage, where we
                  specialize in providing
                  <br /> comprehensive support for your move to Canada. Whether
                  you’re seeking <br />
                  to study, work, or permanently immigrate, we offer
                  professional guidance and
                  <br /> personalized services to help you through the Canadian
                  visa and immigration process.
                  <br /> Our services cover a wide range of visa types,
                  including skilled worker
                  <br /> programs, student visas, family sponsorship, and more.
                  <br />
                  We are committed to helping you understand the requirements,
                  <br />
                  navigate the paperwork, and ensure a smooth and successful
                  application.
                  <br /> Let us take the stress out of your immigration journey
                  and <br />
                  make Canada your new home with confidence.
                </div>
              </div>
              {/* <div className="button-block animate__animated animate__fadeInLeft animate__delay-0-8s">
                <input
                  className="body3text-dark"
                  type="text"
                  placeholder="Email"
                />
                <a
                  className="button-main inline-flex hover:bg-lime bg-black text-white text-button px-7 py-3 items-center gap-2"
                  href="/contact/contact-two"
                >
                  <Icon.ArrowRight className="text-white" />
                  <span>Get started</span>
                </a>
              </div> */}
            </div>
            <div className="slider-img animate__animated animate__fadeInRight animate__delay-0-2s">
              <div className="bg-main">
                <Image
                  width={5000}
                  height={5000}
                  className="h-full w-full"
                  src="/images/slider/slider2.png"
                  alt=""
                />
              </div>
              <Image
                width={5000}
                height={5000}
                className="w-[250px]"
                src="/images/slider/subslider2-1.png"
                alt=""
              />
              <Image
                width={5000}
                height={5000}
                className=" w-[278px]"
                src="/images/slider/subslider2-2.png"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SliderTwo;
