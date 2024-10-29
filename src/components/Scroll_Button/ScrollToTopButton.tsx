"use client"
import ScrollToTop from "react-scroll-up";
import { BsFillRocketFill } from "react-icons/bs";
export default function ScrollTotopButton(){
    return (
        <div className="relative z-[300]">
            <ScrollToTop showUnder={160}>
                <p className="font-bold text-[#c0b596] cursor-pointer text-3xl hover:border-2 hover:border-[#c0b596] hover:rounded-full p-3" >

                <BsFillRocketFill />
                </p>
            </ScrollToTop>
        </div>
    )
}
