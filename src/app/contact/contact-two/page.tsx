"use client";
import TopNavOne from "@/components/Header/TopNav/TopNavOne";
import MenuOne from "@/components/Header/Menu/MenuOne";
import BreadcrumbItem from "@/components/Breadcrumb/BreadcrumbItem";
import CtaOne from "@/components/Section/CTA/CtaOne";
import Footer from "@/components/Footer/Footer";
import * as Icon from "@phosphor-icons/react/dist/ssr";
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactStyleTwo() {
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
          to_email: "your-email@example.com",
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
    <div className="overflow-x-hidden">
      <header id="header">
        <TopNavOne />
        <MenuOne />
      </header>
      <main className="content">
        <div className="inset-0 bg-gradient-to-r from-[#1c233d]/85 to-transparent">
          <BreadcrumbItem
            link="Contact us"
            img="/images/banner/about1.jpg"
            title="Contact us"
            desc="Explore our Contact Us page for prompt assistance from our dedicated team."
          />
        </div>
        <div className="form-contact style-one lg:py-[100px] sm:py-16 py-10">
          <div className="container flex max-xl:flex-col xl:items-center justify-between gap-y-8">
            <div className="w-full xl:w-1/2">
              <div className="text-button-uppercase text-[--line]">
                Contact us
              </div>
              <div className="heading5 mt-3">Get in touch</div>
              <div className="body3 mt-2">
                We will get back to you within 24 hours, or call us every day
              </div>
              <div className="list-more-infor mt-8">
                <div className="item flex items-center gap-3 mt-5">
                  <div className="flex items-center justify-center w-8 h-8 bg-black flex-shrink-0">
                    <Icon.Phone weight="fill" className="text-white text-2xl" />
                  </div>
                  <div className="line-y"></div>
                  <div className="body2">+123 456 7890</div>
                </div>
                <div className="item flex items-center gap-3 mt-5">
                  <div className="flex items-center justify-center w-8 h-8 bg-black flex-shrink-0">
                    <Icon.EnvelopeSimple
                      weight="bold"
                      className="text-white text-2xl"
                    />
                  </div>
                  <div className="line-y"></div>
                  <div className="body2">info@example.com</div>
                </div>
                <div className="item flex items-center gap-3 mt-5">
                  <div className="flex items-center justify-center w-8 h-8 bg-black flex-shrink-0">
                    <Icon.MapPin
                      weight="bold"
                      className="text-white text-2xl"
                    />
                  </div>
                  <div className="line-y"></div>
                  <div className="body2">
                    123 Business Avenue, Suite 100, New York, NY 10001
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full xl:w-5/12 sm:p-10 p-8">
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="form-block flex flex-col justify-between gap-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full bg-surfacetext-dark caption1 px-4 py-3"
                    type="text"
                    placeholder="Name"
                    required
                  />
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full bg-surfacetext-dark caption1 px-4 py-3"
                    type="text"
                    placeholder="Subject"
                    required
                  />
                  <div className="col-span-2">
                    <input
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full bg-surfacetext-dark caption1 px-4 py-3"
                      type="email"
                      placeholder="Email"
                      required
                    />
                  </div>
                  <div className="col-span-2">
                    <select
                      className="w-full bg-surfacetext-dark caption1 pl-3 py-3 "
                      name="form"
                    >
                      <option value="Financial Planning">Student visa</option>
                      <option value="Business Planning">Working visa</option>
                      <option value="Development Planning">Business visa</option>
                    </select>
                    <i className="ph ph-caret-down"></i>
                  </div>
                  <div className="col-span-2 w-full">
                    <textarea
                      name="message"
                      rows={7}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="What you want to say?"
                      className="w-full bg-surfacetext-dark caption1 px-4 py-3"
                    />
                  </div>
                </div>
                <div className="button-block">
                  <button
                    type="submit"
                    className="button-main hover:border-blue bg-blue text-white text-button"
                  >
                    {loading ? "Sending..." : "Submit request"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d13275.57186668783!2d73.05625599999999!3d33.7117184!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2s!4v1797603408940!5m2!1sen!2s"
          width="1920"
          height="800"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        ></iframe>
        <CtaOne />
      </main>
      <footer id="footer">
        <Footer />
      </footer>
    </div>
  );
}
