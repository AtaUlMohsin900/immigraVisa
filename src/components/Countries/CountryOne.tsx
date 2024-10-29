import React from "react";
import Image from "next/image";
import Link from "next/link";
import * as Icon from "@phosphor-icons/react/dist/ssr";

const CountryOne = () => {
  return (
    <div className="slider-block style-two">
      <div className="slider-main">
        <div className="slider-item">
          <div className="container">
            <div className="text-content flex flex-col justify-between gap-y-10">
              <div className="title">
                <div className="heading2 animate__animated animate__fadeInLeft animate__delay-0-2s">
                  our Gateway to a New <br /> Life in Australia
                </div>
                <div className="body2text-dark mt-4 animate__animated animate__fadeInLeft animate__delay-0-8s">
                  Your trusted guide to making your move to Australia seamless
                  and stress-free.
                  <br />
                  Whether you&apos;re looking to study, work, or permanently
                  settle in Australia,
                  <br />
                  we provide expert advice and personalized assistance <br />
                  to help you navigate the visa and immigration process with
                  ease.
                  <br />
                  Our services include detailed information on various visa
                  types, eligibility requirements,
                  <br /> and step-by-step guidance on applications. From skilled
                  migration, student visas,
                  <br /> and family reunification to employer-sponsored visas,
                  we ensure <br />
                  you are well-informed and supported every step of the way.
                  <br />
                  Let us help you make Australia your new home with
                  <br /> confidence and clarity.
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
                  src="/images/slider/slider1.png"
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

export default CountryOne;
