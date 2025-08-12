import React from "react";
import { FaEnvelope, FaPhone, FaWhatsapp } from "react-icons/fa";

const ContactInfo = () => {
    const phoneNumber = "+8801677057845";
    return (
        <div id="contact" className="w-full mx-auto mt-20 h-auto relative md:h-[300px] bg-gradient-to-r from-blue-500 to-red-400 flex flex-col justify-center items-center ">
            <div className="w-11/12  space-y-6 md:space-y-10 py-10 md:py-0 px-4 md:px-0 ">
                <h1 className="text-center text-2xl md:text-5xl font-extrabold text-gray-100 mb-4 dark:text-secondary">
                    Contact Information
                </h1>
                <p className="text-center px-6 md:px-0 text-xs md:text-base font-normal text-gray-300 mb-8 dark:text-white">
                    Feel free to reach out to me via email, phone, or WhatsApp.
                </p>

                <div className="flex flex-col md:flex-row justify-center items-center gap-6">
                    {/* Email */}
                    <a
                        href="mailto:tonmoykhan.free@gmail.com"
                        className="flex items-center gap-3 p-4 rounded-full bg-gray-200 dark:bg-gray-800 shadow-md hover:scale-105 transition-transform duration-300"
                    >
                        <FaEnvelope className="text-primary dark:text-secondary text-xl" />
                        <span className="dark:text-white">tonmoykhan.free@gmail.com</span>
                    </a>

                    {/* Phone */}
                    <a
                        href="tel:+8801677057845"
                        className="flex items-center gap-3 p-4 rounded-full bg-gray-200 dark:bg-gray-800 shadow-md hover:scale-105 transition-transform duration-300"
                    >
                        <FaPhone className="text-primary dark:text-secondary text-xl" />
                        <span className="dark:text-white">+880 16770-57-845</span>
                    </a>

                    {/* WhatsApp (Optional) */}
                    <a
                        href={`https://wa.me/${phoneNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-4 rounded-full bg-gray-200 dark:bg-gray-800 shadow-md hover:scale-105 transition-transform duration-300"
                    >
                        <FaWhatsapp className="text-primary dark:text-secondary text-2xl" />
                        <span className="dark:text-white">WhatsApp</span>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ContactInfo;
