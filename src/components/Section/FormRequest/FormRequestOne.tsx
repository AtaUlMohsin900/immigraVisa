"use client"

import * as Icon from "@phosphor-icons/react/dist/ssr";

import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";


interface FormState {
  name: string;
  email: string;
  
}

const FormRequestOne = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: ""
   
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        "service_dmpxmtf",
        "template_09pw4ue",
        {
          from_name: form.name,
          to_name: "Ariba",
          from_email: form.email,
          to_email: "aribafatima9000@gmail.com",
        
        },
        "N_ws69kv5YjaEQLyS"
      )
      .then(
        () => {
          setLoading(false);
          alert("Thank you. I will get back to you as soon as possible.");
          setForm({
            name: "",
            email: ""
            
          });
        },
        (error) => {
          setLoading(false);
          console.error(error);
          alert("Ohh, something went wrong. Please try again.");
        }
      );
  };

  
  return (
    <div className="form-request-block lg:mt-[100px] sm:mt-16 mt-10">
      <div className="container">
        <div className="heading flex max-xl:flex-col xl:items-center gap-4 justify-between">
          <div className="heading3">Request a free call back.</div>
          <div className="body3text-dark">
                Partnering with the ImmigraVisa Immigration Team Will Change the
             <br className="max-md:hidden" />
                Way You Think – Start Today!{" "}
          </div>
        </div>
        <form 
        ref={formRef}
        onSubmit={handleSubmit}
        className="form md:mt-10 mt-6 flex max-lg:flex-col lg:items-center justify-between gap-8 pb-14 border-b border-line shadow-black">
          <div className="grid lg:grid-cols-3 gap-6 w-full">
            <div className="w-full">
              <input
               name="name"
               value={form.name}
               onChange={handleChange}
                className="body3 md:py-[14px] py-3 px-5 bg-surface  w-full"
                type="text"
                placeholder="First name*"
                required
              />
            </div>
            <div className="w-full">
              <input
              name="email"
              value={form.email}
              onChange={handleChange}
                className="body3 md:py-[14px] py-3 px-5 bg-surface  w-full"
                type="email"
                placeholder="Email"
                required
              />
            </div>
            <div className="w-full select-arrow-none relative">
              <select
                className="body3 md:py-[14px] py-3 px-5 bg-surface  w-full"
                name="category"
              >
                <option value="Student visa">Student visa</option>
                <option value="Tourist visa">Tourist visa</option>
                <option value="Working visa">Working visa</option>
                <option value="Business  visa">Business visa</option>
              </select>
              <Icon.CaretDown className="absolute top-1/2 -translate-y-1/2 right-5" />
            </div>
          </div>
          <button className="button-main flex-shrink-0 bg-black hover:bg-[#b09973] text-white ">
          {loading ? "Sending..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
};
export default FormRequestOne;
