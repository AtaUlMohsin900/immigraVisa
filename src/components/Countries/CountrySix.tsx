import React from "react";
import Image from "next/image";
import Link from "next/link";
import * as Icon from "@phosphor-icons/react/dist/ssr";

const CountrySix = () => {
  return (
    <div className="slider-block style-two">
      <div className="slider-main">
        <div className="slider-item">
          <div className="container">
            <div className="text-content flex flex-col justify-between gap-y-10">
              <div className="title">
                <div className="heading2 animate__animated animate__fadeInLeft animate__delay-0-2s">
                  Begin Your Journey <br />
                  to the U.S. with <br />
                  Confidence.
                </div>
                <div className="body2text-dark mt-4 animate__animated animate__fadeInLeft animate__delay-0-8s">
                  Welcome to our United States Immigration Services webpage,
                  your trusted partner
                  <br /> in navigating the U.S. immigration process. Whether
                  you&apos;re seeking to work,
                  <br /> study, or make a permanent move, we provide
                  personalized advice and
                  <br /> professional assistance to ensure a smooth and
                  successful visa application.
                  <br /> Our services cover a variety of visa options, including
                  work visas, <br />
                  student visas, family reunification, and green card
                  applications. We guide <br />
                  you through the eligibility requirements and paperwork,
                  <br />
                  ensuring you&apos;re prepared for every step of the process.
                  Let <br />
                  us help you make the United States your new
                  <br /> home with ease and confidence.
                </div>
              </div>
              <div className="button-block animate__animated animate__fadeInLeft animate__delay-0-8s">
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
              </div>
            </div>
            <div className="slider-img animate__animated animate__fadeInRight animate__delay-0-2s">
              <div className="bg-main">
                <Image
                  width={5000}
                  height={5000}
                  className="h-full w-full"
                  src="/images/slider/slider6.png"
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

export default CountrySix;
