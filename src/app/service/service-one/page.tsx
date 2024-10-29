import TopNavOne from "@/components/Header/TopNav/TopNavOne";
import MenuOne from "@/components/Header/Menu/MenuOne";
import BreadcrumbItem from "@/components/Breadcrumb/BreadcrumbItem";
import ServiceFive from "@/components/Section/Service/ServiceFive";
import serviceData from "@/data/service.json";
import Partner from "@/components/Section/Partner/PartnerAbout";
import CtaOne from "@/components/Section/CTA/CtaOne";
import Footer from "@/components/Footer/Footer";
import Image from "next/image";
import React from "react";
export default function ServiceStyleOne() {
  return (
    <>
      <div className="overflow-x-hidden">
        <header id="header">
          <TopNavOne />
          <MenuOne />
        </header>
        <main className="content ">
          <div className="inset-0 bg-gradient-to-r from-[#1c233d]/85 to-transparent">
            <BreadcrumbItem
              link="Our Services"
              img="/images/banner/about2.png"
              title="Our Services"
              desc="Expand your knowledge and skills in Imigration trading through our educational resources."
            />
          </div>

          <div className="mt-[100px]">
            <div className="container">
              <div className="flex gap-8 max-lg:flex-col-reverse">
                <div className="w-full lg:w-1/2 flex flex-col justify-between gap-5 pr-10">
                  <div className="heading3">
                  Study Visa Services by our Consultant
                  </div>
                  <div className="body2text-dark">
                  Unversel Immigration Services Consultant has been a leading provider of comprehensive study abroad services, dedicated to helping students fulfill their academic aspirations overseas. With extensive experience and in-depth knowledge of the visa application process, we ensure a seamless and successful journey for every student.
            </div>
                 <div className="button-block">
                    <a
                      className="button-main hover:bg-black text-white bg-blue text-button inline-block py-3 px-9 "
                      href="/service/service-detail/education-visa"
                    >
                      Discovery
                    </a>
                  </div>
                </div>
                <div className="w-full lg:w-1/2">
                  <div className="bg-img w-full overflow-hidden">
                    <Image
                      width={5000}
                      height={5000}
                      className="w-full h-full block"
                      src="/images/component/bottom-slider-three.jpg"
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <ServiceFive data={serviceData} title="" />
          <Partner />
          <CtaOne />
        </main>
        <footer id="footer">
          <Footer />
        </footer>
      </div>
    </>
  );
}
