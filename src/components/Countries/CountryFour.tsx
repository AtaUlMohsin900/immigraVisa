import React from "react";
import Image from "next/image";
import Link from "next/link";
import * as Icon from "@phosphor-icons/react/dist/ssr";

const CountryFour = () => {
  return (
    <div className="slider-block style-two">
      <div className="slider-main">
        <div className="slider-item">
          <div className="container">
            <div className="text-content flex flex-col justify-between gap-y-10">
              <div className="title">
                <div className="heading2 animate__animated animate__fadeInLeft animate__delay-0-2s">
                  Unlock a New Life in
                  <br /> Beautiful Italy
                </div>
                <div className="body2text-dark mt-4 animate__animated animate__fadeInLeft animate__delay-0-8s">
                  Welcome to our Italy Immigration Services webpage, your
                  dedicated resource for a seamless
                  <br /> move to Italy. Whether you&apos;re looking to work,
                  study, or settle permanently,
                  <br /> we offer expert advice and personalized assistance to
                  guide you through the Italian
                  <br /> visa and immigration process. Our services include
                  assistance with various <br />
                  visa types, such as work visas, student visas, family
                  reunification, and long-term <br />
                  residency. We provide detailed information on requirements and
                  <br />
                  applications, ensuring that your path to living in Italy is
                  <br />
                  clear and stress-free. Let us help you make Italy
                  <br /> your new home with confidence and ease.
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
                  src="/images/slider/slider4.png"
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

export default CountryFour;
