import React from "react";
import Image from "next/image";
import Link from "next/link";
import * as Icon from "@phosphor-icons/react/dist/ssr";

const TopNavTwo = () => {
  return (
    <>
      <div className="top-nav style-two bg-[#272c3f]">
        <div className="container flex items-center justify-between h-[44px]">
          <div className="select-block relative">
            <select className="border-none outline-none bg-[#272c3f] text-white p-2 caption2">
              <option value="English">English</option>
              <option value="France">France</option>
              <option value="Espana">Espana</option>
              <option value="Russian">Russian</option>
              <option value="Arabi">Arabi</option>
              <option value="Urdu">Urdu</option>
              <option value="Hindi">Hindi</option>
            </select>
            <Icon.CaretDown
              weight="bold"
              className="text-xs text-[#c0b596] icon -right-2"
            />
          </div>
          <div className="right-block flex items-center">
            <div className="location flex items-center max-lg:hidden">
              <i className="ph-light ph-map-pin text-white fs-20"></i>
              <Icon.MapPin className="text-[#c0b596] text-xl" />
              <span className="ml-2 caption1 text-white">
                12 Saint Pauls Road Coventry Westmidland CV65DF
              </span>
            </div>
            <div className="line h-8 w-px bg-grey max-sm:hidden ml-4"></div>

            <div className="mail lg:ml-5 flex items-center">
              <Icon.Envelope className="text-[#c0b596] text-xl" />
              <span className="ml-2 caption1 text-white">Info@uisl.uk</span>
            </div>
          </div>
          
        </div>
        <div className="line w-[90%] h-px bg-grey mx-auto max-sm:hidden mt-1">
          {" "}
        </div>
      </div>
    </>
  );
};

export default TopNavTwo;
