"use client"
import Link from "next/link";
import * as Icon from "@phosphor-icons/react/dist/ssr";
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

interface Props {
  bgImg: string;
  classname: string;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const FormRequestTwo: React.FC<Props> = ({ bgImg, classname }) => {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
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
          message: form.message,
        },
        "N_ws69kv5YjaEQLyS"
      )
      .then(
        () => {
          setLoading(false);
          alert("Thank you. I will get back to you as soon as possible.");
          setForm({
            name: "",
            email: "",
            subject: "",
            message: "",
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
    <div
      className={`form-request-block ${classname} relative`}
      style={
        bgImg
          ? { backgroundImage: `url('${bgImg}')` }
          : { backgroundColor: `var(--surface)` }
      }
    >
      <div className="container h-full py-[60px] bg-dark-opacity-95">
        <div className="flex max-lg:flex-col lg:items-center justify-between gap-8 h-full">
          <div className="lg:w-1/2">
            <div className="heading2 text-white">
              Let’s build
              <br />
              future together
            </div>
            <div className="caption1 text-surface mt-4">
              Job Searching Just Got Easy. Use Branee to run a hiring site and
              earn
              <br className="max-sm:hidden" />
              money in the process!
            </div>
          </div>
          <div className="lg:w-1/2">
            <form 
            ref={formRef}
            onSubmit={handleSubmit}
            className="form-block md:bg-opacity-50 p-7 flex flex-col justify-between gap-5">
              <div className="heading6 text-white">Need Help?</div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="max-sm:col-span-2">
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full bg-surface caption1 px-4 py-3 "
                    placeholder="name"
                    type="text"
                    required
                  />
                </div>
                <div className="max-sm:col-span-2">
                  <input             
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full bg-surface caption1 px-4 py-3 "
                    type="email"
                    placeholder="Email"
                    required
                  />
                </div>
                <div className="col-span-2 select-block relative">
                  <select
                    className="w-full bg-surface caption1 pl-4 py-3 "
                    name="form"
                  >
                    <option value="Student visa">
                      Student visa
                    </option>
                    <option value="Working visa">Working visa</option>
                    <option value="Business  visa">
                     Business  visa
                    </option>
                  </select>
                  <Icon.CaretDown className="absolute top-1/2 -translate-y-1/2 right-4" />
                </div>
                <div className="col-span-2">
                  <textarea
                    className="w-full bg-surface caption1 px-4 py-3 "
                    name="message"
                      rows={7}
                      value={form.message}
                      onChange={handleChange}
                    placeholder="Your Message"
                  ></textarea>
                </div>
              </div>
              <div className="button-block">
                <button className="button-main bg-blue text-white text-button">
                {loading ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
export default FormRequestTwo;
