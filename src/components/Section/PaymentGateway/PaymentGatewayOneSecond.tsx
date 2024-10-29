"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useInView } from "framer-motion";
import * as Icon from "@phosphor-icons/react/dist/ssr";

const PaymentGatewayOneSecond = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section
      className="payment-gateway-one style-second lg:mt-[100px] sm:mt-16 mt-10"
      ref={ref}
    >
      <div className="container">
        <div className="content flex items-center gap-8">
          <div className="w-full xl:w-5/12 flex flex-col gap-y-6">
            <h3 className="heading3">Unlock the Top Training You Deserve</h3>
            <div className="body2text-dark">
              Many versions of passages are available, but most have been
              altered in some way, with random words injected that don&apos;t
              quite make sense.
            </div>
            <div className="list-service">
              <div className="service-item flex items-center">
                <Icon.Check weight="bold" className="text-blue text-2xl" />
                <div className="text-button ml-3">Citizenship Test</div>
              </div>
              <div className="service-item flex items-center mt-3">
                <Icon.Check weight="bold" className="text-blue text-2xl" />
                <div className="text-button ml-3">IELTS Coaching</div>
              </div>
              <div className="service-item flex items-center mt-3">
                <Icon.Check weight="bold" className="text-blue text-2xl" />
                <div className="text-button ml-3">TOEFL Coaching</div>
              </div>
              <div className="service-item flex items-center mt-3">
                <Icon.Check weight="bold" className="text-blue text-2xl" />
                <div className="text-button ml-3">PTE Coaching</div>
              </div>
            </div>
            <div className="button-block">
              <Link
                className="button-main hover:bg-blue text-white bg-[#c0b596] "
                href="/contact/contact-two"
              >
                Get started
              </Link>
            </div>
            
          </div>

          <div className="w-11/12 xl:w-7/12">
            <div
              className="right pl-10"
              style={{
                transform: isInView ? "none" : "translateX(60px)",
                opacity: isInView ? 1 : 0,
                transition: "all 0.7s cubic-bezier(0.17, 0.55, 0.55, 1) 0.3s",
              }}
            >
              <div className="bg-img">
                <Image
                  width={5000}
                  height={5000}
                  className="w-full"
                  src="/images/component/gateway2-bg.png"
                  alt=""
                />
              </div>
              <div className="feature-item py-4 px-6  bg-white inline-flex items-center gap-4 bg-opacity-0">
                <i className="icon-list text-2xl bg-[#c0b596] p-4 "> </i>
                <div className="text">
                  <div className="heading7">2K+</div>
                  <div className="heading7text-dark">Visa Cases</div>
                </div>
              </div>
              <div className="feature-item py-4 px-6  bg-white inline-flex items-center gap-4 bg-opacity-0">
                <Icon.Star weight="fill" className="text-yellow text-3xl" />
                <div className="text">
                  <div className="text-black text-xl">4.8</div>
                  <div className="heading7text-dark">Satisfaction</div>
                </div>
              </div>
              <div className="feature-item py-4 px-6  bg-white inline-flex items-center gap-4 bg-opacity-0">
                <i className="icon-user text-2xl bg-[#c0b596] py-4 px-5 "> </i>
                <div className="text">
                  <div className="text-white text-xl">5 Years</div>
                  <div className="heading7text-dark">Consultant Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default PaymentGatewayOneSecond;
