// components/HeroVideo.jsx

import React, { useContext } from 'react';
import coin from '../../assets/video/coin.mp4';
import { Link } from 'react-router';
import { AuthContext } from '../../provider/AuthProvider';
import handwave from '../../assets/lottie/handwave.json';
import Lottie from 'lottie-react';
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import me from '../../assets/photo/me.png';

const HeroVideo = () => {
    const { user } = useContext(AuthContext);
    return (
        <div id='home' className="relative w-full h-[100vh] overflow-hidden">
            {/* 🔹 Background Video */}
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute top-0 left-0 w-full h-full object-cover z-0"
            >
                <source src={coin} type="video/mp4" />
                Your browser does not support the video tag.
            </video>
            {/* <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://youtu.be/RqgT14-yl74?si=xdCM9mjdW1X_wGaV"
                title="YouTube video background"
                frameBorder="0"
                allow="autoplay; fullscreen"
                allowFullScreen
            ></iframe> */}

            {/* 🔹 Overlay (dark layer) */}
            {/* <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/50 to-transparent z-10" /> */}

            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black to-transparent z-10" />


            {/* 🔹 Content */}
            <div className="relative z-11 w-11/12 mx-auto flex flex-col-reverse md:flex-row items-center justify-center md:justify-between h-full text-white px-4 md:gap-0 gap-16">

                {/* left */}
                <div >
                    <div className='flex  justify-start items-center'>
                        <Lottie animationData={handwave} loop={true} className="md:w-8 md:h-8 w-6 h-6" />
                        <h1 className='text-lg md:text-lg text-gray-300'>As-salamu Alaykum</h1>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold mb-4 
  bg-gradient-to-r from-[rgba(173,216,230,0.8)] to-[rgba(255,182,193,0.8)]  
  bg-clip-text text-transparent">I'm MD.TONMOY KHAN</h1>

                    <p className='text-xl md:text-2xl text-gray-200'>I am a<span className='font-bold'>
                        <TypeAnimation
                            sequence={[
                                " Full Stack Developer (Frontend-Focused)", 2000,
                                " Problem Solver", 2000,
                                " Programmer", 2000,
                            ]}
                            wrapper="span"
                            cursor={true}
                            repeat={Infinity}
                            className="ml-2  bg-gradient-to-r from-[rgba(173,216,230,0.8)] to-[rgba(255,182,193,0.8)]  
  bg-clip-text text-transparent"
                        />
                    </span></p>

                    <p className="text-lg md:text-lg mb-6 text-gray-300">I focus on developing user-friendly web applications that meet the client's requirements, <br /> with attention to detail, scalability, and performance.</p>

                    <>
                        <button className="px-6 py-3 bg-primary hover:bg-secondary text-white font-semibold rounded-lg transition duration-300 cursor-pointer">

                            <Link to="/">Download CV</Link>

                        </button>
                    </>
                </div>

                {/* right*/}
                <div className=''>
                    <div className=' md:w-80 md:h-80 w-52 h-52 p-3 rounded-full bg-gradient-to-r from-[rgba(173,216,230,0.8)] to-[rgba(255,182,193,0.8)] overflow-hidden '>
                        <img src={me} alt="" className='overflow-hidden ml-[3px] mt-[10px]'/>
                    </div>
                </div>


            </div>
        </div>
    );
};

export default HeroVideo;
