import React from "react";
import Image from "next/image";
import Link from "next/link";
import * as Icon from "@phosphor-icons/react/dist/ssr";

const CountryThree = () => {
  return (
    <div className="slider-block style-two">
      <div className="slider-main">
        <div className="slider-item">
          <div className="container">
            <div className="text-content flex flex-col justify-between gap-y-10">
              <div className="title">
                <div className="heading2 animate__animated animate__fadeInLeft animate__delay-0-2s">
                  Open Doors to New <br />
                  Opportunities <br />
                  in Germany
                </div>
                <div className="body2text-dark mt-4 animate__animated animate__fadeInLeft animate__delay-0-8s">
                  Welcome to our Germany Immigration Services webpage, where we
                  offer comprehensive <br />
                  support for your move to Germany. Whether you&apos;re aiming
                  to work, study,
                  <br /> or settle permanently, we provide expert advice and
                  step-by-step assistance
                  <br /> throughout the visa and immigration process. Our
                  services include <br />
                  guidance on various visa options, such as work visas, student
                  visas, family reunification,
                  <br /> and permanent residency. With personalized
                  consultations and up-to-date <br />
                  information on requirements, we ensure a hassle-free
                  experience <br />
                  as you embark on your new life in Germany. Let us guide
                  <br /> you through every stage of your immigration journey
                  <br /> and help you make Germany your new home.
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
                  src="/images/slider/slider3.png"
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

export default CountryThree;
