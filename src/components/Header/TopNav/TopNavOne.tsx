import React from "react";
import Image from "next/image";
import Link from "next/link";
import * as Icon from "@phosphor-icons/react/dist/ssr";

const TopNavOne = () => {
  return (
    <>
      <div className="top-nav style-one bg-[#272c3f] col-span-10 md:col-span-12 pt-1">
        <div className="container flex items-center justify-between h-[44px]">
          <div className="left-block flex items-center">
            <div className="location flex items-center max-lg:hidden mr-2">
              <Icon.MapPin className="text-[#c0b596] text-xl" />
              <span className="ml-2 caption1 text-white">
                123 Business Avenue, Suite 100, New York, NY 10001
              </span>
            </div>

            <div className="line h-8 w-px bg-grey max-sm:hidden ml-2"></div>
            <div className="mail lg:ml-4 flex items-center">
              <Icon.Envelope className="text-[#c0b596]  text-xl" />
              <span className="ml-2 caption1 text-white">info@example.com</span>
            </div>
          </div>
          <div className="right-block flex items-center gap-5">
            <div className="select-block relative">
              <select className="border-none outline-none bg-[#272c3f] text-white p-2 caption2">
                <option value="English">English</option>
                {/* <option value="France">France</option>
                <option value="Espana">Espana</option>
                <option value="Russian">Russian</option>
                <option value="Hindi">Hindi</option>
                <option value="Arabi">Arabi</option>
                <option value="Urdu">Urdu</option> */}
              </select>
              <Icon.CaretDown
                weight="bold"
                className="text-xs text-[#c0b596] icon -right-2"
              />
            </div>
            <div className="line h-8 w-px bg-grey max-sm:hidden"> </div>
            <div className="list-social flex items-center gap-2.5 style-one max-sm:hidden">
              <Link
                className="item  w-7 h-7 border-[#c0b596] border-2 flex items-center justify-center rounded-full"
                href="https://www.facebook.com/"
                target="_blank"
              >
                <i className="icon-facebook text-sm"></i>
              </Link>
              <Link
                className="item  w-7 h-7 border-[#c0b596] border-2 flex items-center justify-center rounded-full"
                href="https://www.linkedin.com/"
                target="_blank"
              >
                <i className="icon-in text-xs"></i>
              </Link>
              <Link
                className="item  w-7 h-7 border-[#c0b596] border-2 flex items-center justify-center rounded-full"
                href="https://www.twitter.com/"
                target="_blank"
              >
                <i className="icon-twitter text-[10px]"></i>
              </Link>
              <Link
                className="item  w-7 h-7 border-[#c0b596] border-2 flex items-center justify-center rounded-full"
                href="https://www.instagram.com/"
                target="_blank"
              >
                <i className="icon-insta text-[10px]"></i>
              </Link>
              <Link
                className="item  w-7 h-7 border-[#c0b596] border-2 flex items-center justify-center rounded-full"
                href="https://www.youtube.com/"
                target="_blank"
              >
                <i className="icon-youtube text-[10px]"></i>
              </Link>
            </div>
          </div>
        </div>
        <div className="line w-[75%] h-px bg-grey mx-auto max-sm:hidden mt-1">
          {" "}
        </div>
      </div>
    </>
  );
};

export default TopNavOne;
