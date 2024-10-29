import React from "react";
import Link from "next/link";
import { CaseStudyType } from "@/type/CaseStudyType";
import * as Icon from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";

interface Props {
  data: CaseStudyType;
  style: string;
}

const CaseStudyItem: React.FC<Props> = ({ data, style }) => {
  return (
    <>
      {style === "style-one" && (
        <div className="case-study-item item-filter">
          <Link
            className="item-main"
            href={"/case-studies/detail/[slug]"}
            as={
              "/case-studies/detail/" +
              data.title.toLowerCase().replace(/ /g, "-")
            }
          >
            <div className="bg-img  overflow-hidden">
              <Image
                width={5000}
                height={5000}
                className="w-full h-full  block duration-700"
                src={data.img}
                alt=""
              />
            </div>
            <div className="infor px-10 text-center -mt-6 relative z-[1]">
              <div className="main-infor bg-white  px-6 py-4 box-shadow-sm">
                <div className="category text-center text-button-uppercasetext-dark">
                  {data.subTitle}
                </div>
                <div className="heading6 text-center mt-2">{data.title}</div>
              </div>
            </div>
          </Link>
        </div>
      )}
      {style === "style-two" && (
        <div className="case-study-item style-two item-filter">
          <div className="item-main">
            <div className="bg-img  overflow-hidden">
              <Image
                width={5000}
                height={5000}
                className="w-full h-full  display-block"
                src={data.img}
                alt=""
              />
              <Link
                className="flex flex-col items-center py-8 px-5 bg-white  text-center"
                href={"/case-studies/detail/[slug]"}
                as={
                  "/case-studies/detail/" +
                  data.title.toLowerCase().replace(/ /g, "-")
                }
              >
                <div className="text-button-sm text-blue">Discovery</div>
                <Icon.ArrowRight className="text-blue" />
              </Link>
            </div>
            <div className="infor bg-white  pt-6">
              <div className="heading6">{data.subTitle}</div>
              <div className="body2text-dark mt-2">{data.title}</div>
            </div>
          </div>
        </div>
      )}
      {style === "style-three" && (
        <div className="case-study-item style-two style-three item-filter">
          <div className="item-main">
            <div className="bg-img  overflow-hidden">
              <Image
                width={5000}
                height={5000}
                className="w-full h-full block"
                src={data.img}
                alt={data.title}
              />
              <Link
                className="flex flex-col items-center py-8 px-5 bg-white  text-center"
                href={"/case-studies/detail/[slug]"}
                as={
                  "/case-studies/detail/" +
                  data.title.toLowerCase().replace(/ /g, "-")
                }
              >
                <div className="text-button-sm text-[#baaa84]">Discovery</div>
                <Icon.ArrowUpRight
                  weight="bold"
                  className="text-[#baaa84] text-xl"
                />
              </Link>
            </div>
            <Link
              className="infor bg-white  pt-6 block"
              href={"/case-studies/detail/[slug]"}
              as={
                "/case-studies/detail/" +
                data.title.toLowerCase().replace(/ /g, "-")
              }
            >
              <div className="heading6">{data.title}</div>
              <div className="body2text-dark capitalize mt-2">
                {data.subTitle}
              </div>
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default CaseStudyItem;
