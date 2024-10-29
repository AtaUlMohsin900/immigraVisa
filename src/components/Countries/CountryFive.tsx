import React from "react";
import Image from "next/image";
import Link from "next/link";
import * as Icon from "@phosphor-icons/react/dist/ssr";

const CountryFive = () => {
  return (
    <div className="slider-block style-two">
      <div className="slider-main">
        <div className="slider-item">
          <div className="container">
            <div className="text-content flex flex-col justify-between gap-y-10">
              <div className="title">
                <div className="heading2 animate__animated animate__fadeInLeft animate__delay-0-2s">
                  Start Your British <br />
                  Journey with <br />
                  Us Today
                </div>
                <div className="body2text-dark mt-4 animate__animated animate__fadeInLeft animate__delay-0-8s">
                  Welcome to our United Kingdom Immigration Services webpage,
                  where we provide
                  <br /> expert guidance and comprehensive support for your move
                  to the UK.
                  <br /> Whether you&apos;re planning to work, study, or
                  permanently settle, our services
                  <br /> are designed to make your visa and immigration process
                  smooth <br />
                  and hassle-free. We offer detailed advice on various visa
                  options, including
                  <br /> work visas, student visas, family sponsorship, and
                  settlement pathways.
                  <br /> With personalized consultations and step-by-step
                  guidance, <br />
                  we ensure you&apos;re fully equipped to navigate the UK
                  immigration <br />
                  system with confidence. Let us help you make the
                  <br /> United Kingdom your new home, supporting <br />
                  you every step of the way.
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
                  src="/images/slider/slider5.png"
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

export default CountryFive;
