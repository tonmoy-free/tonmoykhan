// src/components/SocialLinks.jsx
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub, FaWhatsapp } from "react-icons/fa";
import { BiPhoneCall } from "react-icons/bi";

export default function SocialLinks() {
    const phoneNumber = "+8801677057845";
    return (
        <div className="fixed bottom-5 left-5 flex flex-col gap-3 z-50">
            <a
                href="tel:+8801677057845"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 md:w-10 md:h-10 flex font-bold items-center justify-center rounded-full bg-gradient-to-r from-[rgba(173,216,230,0.8)] to-[rgba(255,182,193,0.8)]   dark:to-[rgba(0,0,139,0.8)] dark:from-black  text-black dark:text-white shadow-lg hover:bg-primary hover:scale-110 transition duration-300 hover:animate-bounce"
            >
                <BiPhoneCall className="text-[15px] md:text-[20px]" />
            </a>

            <a
                href={`https://wa.me/${phoneNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 md:w-10 md:h-10 flex font-bold items-center justify-center rounded-full bg-gradient-to-r from-[rgba(173,216,230,0.8)] to-[rgba(255,182,193,0.8)]   dark:to-[rgba(0,0,139,0.8)] dark:from-black  text-black dark:text-white shadow-lg hover:bg-primary hover:scale-110 transition duration-300 hover:animate-bounce"
            >
                <FaWhatsapp className="text-[15px] md:text-[20px]" />
            </a>

            <a
                href="https://www.facebook.com/md.tonmoy.khan.132489"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-[rgba(173,216,230,0.8)] to-[rgba(255,182,193,0.8)]   dark:to-[rgba(0,0,139,0.8)] dark:from-black  text-black dark:text-white shadow-lg hover:bg-primary hover:scale-110 transition duration-300 hover:animate-bounce"
            >
                <FaFacebookF className="text-[15px] md:text-[18px]" />
            </a>

            <a
                href="https://www.linkedin.com/in/tonmoy-free/"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-[rgba(173,216,230,0.8)] to-[rgba(255,182,193,0.8)]   dark:to-[rgba(0,0,139,0.8)] dark:from-black  text-black dark:text-white shadow-lg hover:bg-primary hover:scale-110 transition duration-300 hover:animate-bounce"
            >
                <FaLinkedinIn className="text-[15px] md:text-[18px]" />
            </a>
            <a
                href="https://github.com/tonmoy-free"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-[rgba(173,216,230,0.8)] to-[rgba(255,182,193,0.8)]   dark:to-[rgba(0,0,139,0.8)] dark:from-black  text-black dark:text-white shadow-lg hover:bg-primary hover:scale-110 transition duration-300 hover:animate-bounce"
            >
                <FaGithub className="text-[15px] md:text-[18px]" />
            </a>
        </div>
    );
}
