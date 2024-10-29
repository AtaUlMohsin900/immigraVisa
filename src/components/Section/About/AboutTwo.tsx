"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import * as Icon from "@phosphor-icons/react/dist/ssr";
import { FaDownload } from "react-icons/fa6";




const AboutTwo = () => {
  const [tabActive, setTabActive] = useState<string>("about us");

  const handleTabActive = (item: string) => {
    setTabActive(item);
  };

  return (
    <div className="about-block lg:py-[100px] sm:py-16 py-10 bg-white">
      <div className="container">
        <div className="row flex max-lg:flex-col lg:items-center gap-y-6">
          <div className="w-full lg:w-1/2">
            <div className="bg-img w-full overflow-hidden ">
              <Image
                src="/images/component/assessment.png"
                width={4000}
                height={4000}
                alt=""
                className="w-full h-full block"
              />
            </div>
          </div>
          <div className="w-full lg:w-1/2 flex-col lg:pl-20">
            <div className="heading3">Sohail Khan</div>
            <div className="nav-infor mt-8">
              <div className="list-nav flex items-center gap-10 border-b border-line w-fit">
                {["about us", "mission", "vision"].map((item, index) => (
                  <div
                    className={`text-button-sm has-line-before line-2px line-blue cursor-pointer capitalize ${
                      tabActive === item ? "active" : ""
                    }`}
                    key={index}
                    onClick={() => handleTabActive(item)}
                  >
                    {item}
                  </div>
                ))}
              </div>
              <div
                className={`description item-filter ${
                  tabActive === "about us" ? "show" : "hide"
                }`}
              >
                <div className="titletext-dark mt-4 text-black">
                  He has 8+ years of experience working in immigration law and
                  has gained experience working under various successful
                  immigration lawyers and solicitors.Sohail Khan assists and
                  represents clients with a range of issues such as Student
                  Visas, Entrepreneur Visa, Work Permits, Sponsrship Licenses,
                  EU free Movement, Marriage Visas , asylum, Vist Visas.
                </div>
                <div className="more-infor mt-6">
                  <div className="infor flex items-center gap-3">
                    <Icon.CheckCircle
                      weight="fill"
                      className="text-blue text-xl"
                    />
                    <div className="text-button">
                      Basic advice on immigration rules, requirements, and
                      procedures.
                    </div>
                  </div>
                  <div className="infor flex items-center gap-3 mt-3">
                    <Icon.CheckCircle
                      weight="fill"
                      className="text-blue text-xl"
                    />
                    <div className="text-button">
                      Guidance on application forms and document preparation
                    </div>
                  </div>
                  <div className="infor flex items-center gap-3 mt-3">
                    <Icon.CheckCircle
                      weight="fill"
                      className="text-blue text-xl"
                    />
                    <div className="text-button">
                      Guidance on the asylum process from the initial <br />
                      application through to submission.
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={`description item-filter ${
                  tabActive === "mission" ? "show" : "hide"
                }`}
              >
                <div className="title body3text-dark mt-4">
                  To empower individuals and families by providing
                  expert immigration guidance, ensuring a seamless journey
                  toward their new beginnings.
                </div>
                <div className="more-infor mt-6">
                  <div className="infor flex items-center gap-3">
                    <Icon.CheckCircle
                      weight="fill"
                      className="text-blue text-xl"
                    />
                    <div className="text-button">
                      Management and calculation of monthly expenses
                    </div>
                  </div>
                  <div className="infor flex items-center gap-3 mt-3">
                    <Icon.CheckCircle
                      weight="fill"
                      className="text-blue text-xl"
                    />
                    <div className="text-button">
                      Identification of monthly income
                    </div>
                  </div>
                  <div className="infor flex items-center gap-3 mt-3">
                    <Icon.CheckCircle
                      weight="fill"
                      className="text-blue text-xl"
                    />
                    <div className="text-button">
                      Creation of savings and investment plan
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={`description item-filter ${
                  tabActive === "vision" ? "show" : "hide"
                }`}
              >
                <div className="title body3text-dark mt-4">
                Vision:
                To be a trusted global leader in immigration consultancy, transforming lives and building diverse communities across borders.
                </div>
                <div className="more-infor mt-6">
                  <div className="infor flex items-center gap-3">
                    <Icon.CheckCircle
                      weight="fill"
                      className="text-blue text-xl"
                    />
                    <div className="text-button">
                      Creation of savings and investment plan
                    </div>
                  </div>
                  <div className="infor flex items-center gap-3 mt-3">
                    <Icon.CheckCircle
                      weight="fill"
                      className="text-blue text-xl"
                    />
                    <div className="text-button">
                      Management and calculation of monthly expenses
                    </div>
                  </div>
                  <div className="infor flex items-center gap-3 mt-3">
                    <Icon.CheckCircle
                      weight="fill"
                      className="text-[#b2a47f] text-xl"
                    />
                    <div className="text-button">
                      Identification of monthly income
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="button-block flex items-center gap-5 md:mt-10 mt-6 pb-2">
              
                 <Link 
                 href="#" 
                 download={"/universel.pdf"} // Path to your PDF file
                 target="_blank" // Opens in a new tab
                 rel="noopener noreferrer" // Security best practice 
                 className="button-main text-on-surface text-[#131935] hover:text-[#99895c] border-2 border-bg-black  flex items-center gap-2">
                   <FaDownload />About us
                 </Link>
              <a
                className="button-main text-on-surface text-[#55d061] hover:text-black border-2 border-bg-black  flex items-center gap-2"
                href=" https://wa.me/07375953483"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon.Phone weight="fill" className="text-xl" />
                <span className="whitespace-nowrap">Whatsapp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AboutTwo;
