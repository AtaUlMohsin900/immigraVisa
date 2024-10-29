"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useInView } from "framer-motion";
import * as Icon from "@phosphor-icons/react/dist/ssr";

const PaymentGatewayOneFirst = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="payment-gateway-one style-first lg:mt-[100px] sm:mt-16 mt-10 bg-surface relative">
      <div className="bg-img lg:absolute top-0 left-0 lg:w-1/2 w-full h-full flex-shrink-0">
        <Image
          className="w-full h-full object-cover"
          width={5000}
          height={5000}
          src="/images/component/960x680.png"
          alt=""
        />
      </div>
      <div className="container w-full lg:py-[150px] pt-14 py-16">
        <div className="w-full flex items-center lg:justify-end" ref={ref}>
          <div
            className="payment-infor lg:w-1/2 xl:pl-20 lg:pl-10"
            style={{
              transform: isInView ? "none" : "translateX(60px)",
              opacity: isInView ? 1 : 0,
              transition: "all 0.7s cubic-bezier(0.17, 0.55, 0.55, 1) 0.3s",
            }}
          >
            <div className="heading flex items-center gap-4 max-lg:flex-wrap">
              <div className="flex items-center">
                <div className="img sm:w-12 w-10 sm:h-12 h-10  overflow-hidden bg-line p-0.5 z-[3] rounded-full">
                  <Image
                    className="full h-full "
                    width={300}
                    height={300}
                    src="/images/member/1.png"
                    alt=""
                  />
                </div>
                <div className="img sm:w-12 w-10 sm:h-12 h-10  overflow-hidden bg-line p-0.5 z-[2] -ml-3 rounded-full">
                  <Image
                    className="full h-full "
                    width={300}
                    height={300}
                    src="/images/member/2.png"
                    alt=""
                  />
                </div>
                <div className="img sm:w-12 w-10 sm:h-12 h-10  overflow-hidden bg-line p-0.5 z-[1] -ml-3 rounded-full">
                  <Image
                    className="full h-full "
                    width={300}
                    height={300}
                    src="/images/member/3.png"
                    alt=""
                  />
                </div>
                <div className="img sm:w-12 w-10 sm:h-12 h-10  overflow-hidden bg-line p-0.5 z-[0] -ml-3 rounded-full">
                  <span className="w-full h-full flex items-center justify-center bg-white  text-button rounded-full">
                    1K
                  </span>
                </div>
              </div>
              <div className="text-buttontext-dark rounded-full">
                Trusted by 1K+ People <br />
                around the globe
              </div>
            </div>
            <div className="text lg:mt-14 mt-5">
              <h3 className="heading3">
              Book a consultation today to ease your stress and improve your asylum chances.
              </h3>
              <div className="body3text-dark lg:mt-6 mt-4">
                Our Asylum Visa Service offers guidance to individuals seeking
                protection from persecution. We assist with the application
                process, ensuring your case is presented clearly based on
                factors like race, religion, nationality, or political opinion.
                Let us help you secure a safer future.
              </div>
            </div>
            <div className="button-block flex items-center max-sm:flex-wrap sm:gap-6 gap-3 lg:mt-12 mt-8 w-fit">
              <Link
                className="button-main box-shadow hover:bg-black text-white bg-[#b09973] whitespace-nowrap "
                href="/contact/contact-two"
              >
                Get started
              </Link>
              <div className="relative">
                <Link
                  className="button-main box-shadow text-[#55d061] hover:bg-[#55d061] hover:text-white text-on-surface bg-white flex items-center gap-2  relative z-[1]"
                  href=" https://wa.me/07375953483"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon.Phone weight="fill" className="text-xl" />
                  <span className="whitespace-nowrap">Whatsapp</span>
                </Link>
                <Image
                  src="/images/component/gateway1-dot.png"
                  className="absolute -right-12 w-[100px] h-auto top-1/2 -translate-y-1/2"
                  width={4000}
                  height={4000}
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default PaymentGatewayOneFirst;
