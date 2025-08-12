import React from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook } from "react-icons/fa";

const SocialLinksFront = () => {
    return (
        <div id="social" className="w-11/12 mx-auto">
            <div className='mt-20'>
                <h1 className='text-center text-2xl md:text-5xl font-extrabold text-primary mb-4 dark:text-secondary'>Social Links</h1>
                <p className='text-center px-6 md:px-0 text-xs md:text-base font-normal text-gray-600 mb-2 lg:mb-8 md:mb-8 dark:text-white'>
                    Stay in touch through my socials.
                </p>
            </div>
            <div className="flex gap-6 mt-6 justify-center items-center">

                {/* Facebook */}
                <div className="flex justify-center items-center flex-col space-y-[3px]">
                    <a
                        href="https://www.facebook.com/md.tonmoy.khan.132489"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-600 text-white 
                   hover:scale-110 hover:bg-blue-700 transition-transform duration-300 shadow-md"
                    >
                        <FaFacebook size={22} />
                    </a>
                    <p className="dark:text-white">Facebook</p>
                </div>


                {/* GitHub */}
                <div className="flex justify-center items-center flex-col space-y-[3px]">
                    <a
                        href="https://github.com/tonmoy-free"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-800 text-white 
                   hover:scale-110 hover:bg-black transition-transform duration-300 shadow-md"
                    >
                        <FaGithub size={22} />
                    </a>
                    <p className="dark:text-white">GitHub</p>
                </div>

                {/* LinkedIn */}
                <div className="flex justify-center items-center flex-col space-y-[3px]">
                    <a
                        href="https://www.linkedin.com/in/tonmoy-free/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-500 text-white 
                   hover:scale-110 hover:bg-blue-600 transition-transform duration-300 shadow-md"
                    >
                        <FaLinkedin size={22} />
                    </a>
                    <p className="dark:text-white">LinkedIn</p>
                </div>


            </div>
        </div>

    );
};

export default SocialLinksFront;

