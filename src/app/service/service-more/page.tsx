import TopNavOne from "@/components/Header/TopNav/TopNavOne";
import MenuOne from "@/components/Header/Menu/MenuOne";
import BreadcrumbItem from "@/components/Breadcrumb/BreadcrumbItem";
import ServiceFilter from "@/components/Section/Service/ServiceFilter";
import serviceData from "@/data/service.json";
import CtaOne from "@/components/Section/CTA/CtaOne";
import Footer from "@/components/Footer/Footer";
import React from "react";

export default function ServiceStyleMore() {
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
              img="/images/banner/about2.png"
              title="Our Services"
              desc="Expand your knowledge and skills in Imigration trading through our educational resources."
            />
          </div>
          <ServiceFilter data={serviceData} />
          <CtaOne />
        </main>
        <footer id="footer">
          <Footer />
        </footer>
      </div>
    </>
  );
}
