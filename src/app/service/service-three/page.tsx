"use client";

import { useState } from "react";
import Link from "next/link";
import TopNavOne from "@/components/Header/TopNav/TopNavOne";
import MenuOne from "@/components/Header/Menu/MenuOne";
import BreadcrumbItem from "@/components/Breadcrumb/BreadcrumbItem";
import ServiceFilter from "@/components/Section/Service/ServiceFilter";
import serviceData from "@/data/service.json";
import CtaOne from "@/components/Section/CTA/CtaOne";
import Footer from "@/components/Footer/Footer";
import * as Icon from "@phosphor-icons/react/dist/ssr";
import faqData from "@/data/faqs.json";
import Image from "next/image";
import React from "react";

export default function ServiceStyleThree() {
  const [faq, setFaq] = useState<number | null>(1);

  const handleFaq = (id: number) => {
    setFaq((prevId) => (prevId === id ? null : id));
  };

  return (
    <>
      <div className="overflow-x-hidden">
        <header id="header">
          <TopNavOne />
          <MenuOne />
        </header>
        <main className="content">
          <div className="inset-0 bg-gradient-to-r from-[#1c233d]/85 to-transparent">
            <BreadcrumbItem
              link="Our Services"
              img="/images/banner/about1.jpg"
              title="Our Services"
              desc="Expand your knowledge and skills in Imigration trading through our educational resources."
            />
          </div>
          <div className="content-detail-block lg:py-[100px] sm:py-16 py-10">
            <div className="container">
              <div className="flex max-xl:flex-col gap-y-8">
                <div className="col-12 xl:w-3/4">
                  <div className="content-para xl:pr-[80px]">
                    <div className="heading3">
                    Business Visas
                    </div>
                    <div className="body2text-dark mt-4">
                    Business visas play a vital role in supporting a globally mobile workforce. They allow individuals to enter foreign countries for specific business-related purposes, including meetings, seminars, conferences, trade shows, limited sales efforts, contract discussions, and supervisory activities. Importantly, business visas are designed for short-term engagements and do not replace the need for formal work authorizations.
                    </div>
                    <div className="bg-img mt-8 mb-8">
                      <Image
                        width={5000}
                        height={5000}
                        className="w-full h-full"
                        src="/images/component/960x680.png"
                        alt=""
                      />
                    </div>
                    <div className="heading6">
                      We offer diverse business solutions.
                    </div>
                    <div className="body2text-dark mt-4">{`Our Business Visa services ensure that your company and business travelers remain fully compliant, empowering you to swiftly and efficiently mobilize your team for business trips worldwide.In many countries, an increased emphasis on immigration and illegal working is giving rise to increased workplace audits and inspections, with particular scrutiny on the activities performed by employees while on business visas.`}</div>
                    <div className="list-feature mt-8">
                      <div className="flex max-lg:flex-col gap-y-3">
                        <div className="w-full lg:w-1/2 gap-y-3 flex flex-col">
                          <div className="item flex items-center gap-4">
                            {" "}
                            <Icon.CheckCircle
                              weight="fill"
                              className="text-xl text-blue flex-shrink-0"
                            />
                            <div className="text-button">
                            Expert Guidance on visa requirements and application processes.
                            </div>
                          </div>
                          <div className="item flex items-center gap-4">
                            {" "}
                            <Icon.CheckCircle
                              weight="fill"
                              className="text-xl text-blue flex-shrink-0"
                            />
                            <div className="text-button">
                            Comprehensive Document Support to streamline paperwork and ensure accuracy.




                            </div>
                          </div>
                          <div className="item flex items-center gap-4">
                            {" "}
                            <Icon.CheckCircle
                              weight="fill"
                              className="text-xl text-blue flex-shrink-0"
                            />
                            <div className="text-button">
                            Real-Time Status Tracking to keep you updated at every stage.
                            </div>
                          </div>
                        </div>
                        <div className="w-full lg:w-1/2 gap-y-3 flex flex-col">
                          <div className="item flex items-center gap-4">
                            {" "}
                            <Icon.CheckCircle
                              weight="fill"
                              className="text-xl text-blue flex-shrink-0"
                            />
                            <div className="text-button">
                            Compliance Assurance to meet all legal regulations and avoid complications.
                            </div>
                          </div>
                          <div className="item flex items-center gap-4">
                            {" "}
                            <Icon.CheckCircle
                              weight="fill"
                              className="text-xl text-blue flex-shrink-0"
                            />
                            <div className="text-button">
                            Global Coverage for seamless business travel support across multiple countries.
                            </div>
                          </div>
                          <div className="item flex items-center gap-4">
                            {" "}
                            <Icon.CheckCircle
                              weight="fill"
                              className="text-xl text-blue flex-shrink-0"
                            />
                            <div className="text-button">
                              Education and Resources
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="list-question lg:mt-[60px] mt-8">
                      <div className="heading6">Questions about service</div>
                      {faqData.slice(0, 4).map((item) => (
                        <div
                          key={item.id}
                          className={`question-item hover-box-shadow pointer mt-5 px-7  border border-line cursor-pointer ${
                            faq === item.id ? "open" : ""
                          }`}
                          onClick={() => handleFaq(item.id)}
                        >
                          <div className="question-item-main flex items-center justify-between py-4 heading7">
                            {item.title}
                            {faq === item.id ? (
                              <Icon.Minus weight="bold" className="text-xl" />
                            ) : (
                              <Icon.Plus weight="bold" className="text-xl" />
                            )}
                          </div>
                          <div className="content-question">
                            <div className="border-line w-full"></div>
                            <div className="body3text-dark pb-4">
                              {item.desc}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="w-full xl:w-1/4">
                  <div className="more-infor border border-line  py-8 px-6">
                    <div className="heading6">The best our Services</div>
                    <div className="body3text-dark mt-2">
                      Whether you have a team of 2 or 200, our shared team
                      inboxes{" "}
                    </div>
                    <div className="list-nav mt-4">
                      <Link
                        className="nav-item  flex-between p-12"
                        href={"/service/service-detail/[slug]"}
                        as={"/service/service-detail/financial-assessment"}
                      >
                        <div className="text-buttontext-dark">
                          Student visa
                        </div>
                        <i className="ph-bold ph-caret-right hidden"></i>
                      </Link>
                      <Link
                        className="nav-item  flex-between p-12 mt-12"
                        href={"/service/service-detail/[slug]"}
                        as={"/service/service-detail/portfolio-management"}
                      >
                        <div className="text-buttontext-dark">
                          Payment Solution
                        </div>
                        <i className="ph-bold ph-caret-right hidden"></i>
                      </Link>
                      <Link
                        className="nav-item  flex-between p-12 mt-12"
                        href={"/service/service-detail/[slug]"}
                        as={"/service/service-detail/financial-assessment"}
                      >
                        <div className="text-buttontext-dark">
                          Imigration Financial
                        </div>
                        <i className="ph-bold ph-caret-right hidden"></i>
                      </Link>
                      <Link
                        className="nav-item  flex-between p-12 mt-12"
                        href={"/service/service-detail/[slug]"}
                        as={
                          "/service/service-detail/Visa Consultant-development"
                        }
                      >
                        <div className="text-buttontext-dark">
                          Visa Consultant
                        </div>
                        <i className="ph-bold ph-caret-right hidden"></i>
                      </Link>
                      <Link
                        className="nav-item  flex-between p-12 mt-12"
                        href={"/service/service-detail/[slug]"}
                        as={"/service/service-detail/internet-banking"}
                      >
                        <div className="text-buttontext-dark">
                          Online Banking
                        </div>
                        <i className="ph-bold ph-caret-right hidden"></i>
                      </Link>
                      <Link
                        className="nav-item  flex-between p-12 mt-12 active"
                        href={"/service/service-detail/[slug]"}
                        as={"/service/service-detail/financial-planning"}
                      >
                        <div className="text-buttontext-dark">
                          Personal Financial
                        </div>
                        <i className="ph-bold ph-caret-right hidden"></i>
                      </Link>
                    </div>
                  </div>
                  <div className="ads-block  md:mt-10 mt-6 relative">
                    <div className="bg-img">
                      {" "}
                      <Image
                        width={5000}
                        height={5000}
                        src="/images/component/ads.png"
                        alt=""
                      />
                    </div>
                    <div className="text flex flex-col justify-between absolute left-0 top-0 w-full h-full p-8">
                      <div className="title">
                        <div className="heading5 text-white">Let’s talk</div>
                        <div className="body3 text-white mt-4">
                          If you have project,
                          <br />
                          contact us!
                        </div>
                      </div>
                      <div className="button-block md:mt-10 mt-6">
                        {" "}
                        <a
                          className="button-main hover:bg-black hover:text-white inline-block bg-white text-button"
                          href="contact-style-one.html"
                        >
                          Learn now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <CtaOne />
        </main>
        <footer id="footer">
          <Footer />
        </footer>
      </div>
    </>
  );
}
