import React from 'react';
import { FaFacebook, FaGithub, FaLinkedin } from 'react-icons/fa';
import reactImage from '../../assets/skill/react.png';
import mongoDBImage from '../../assets/skill/mongodb.png';
import htmlImage from '../../assets/skill/html-5--v1.png';
import cssImage from '../../assets/skill/css.png';
import tailwindImage from '../../assets/skill/tailwindcss.png';
import bootStrapImage from '../../assets/skill/bootstrap.webp';
import vercelImage from '../../assets/skill/vercel.png';
import firebaseImage from '../../assets/skill/firebase.png';
import netlifyImage from '../../assets/skill/netlify.png';
import javaImage from '../../assets/skill/js.png';
import nodeJsImage from '../../assets/skill/node-js.png';
import expressJsImage from '../../assets/skill/express-js.png';
import googleImage from '../../assets/skill/google-logo.png';
import gitImage from '../../assets/skill/git.png';
import gitHubImage from '../../assets/skill/github.webp';
import chatGptImage from '../../assets/skill/chatgpt.png';



const ski = [
    {
        photo: reactImage,
        name: "React",
    },
    {
        photo: mongoDBImage,
        name: "MongoDB",
    },
    {
        photo: htmlImage,
        name: "HTML",
    },
    {
        photo: cssImage,
        name: "CSS",
    },
    {
        photo: tailwindImage,
        name: "TailwindCss",
    },
    {
        photo: bootStrapImage,
        name: "BootStrap",
    },
    {
        photo: vercelImage,
        name: "Vercel",
    },
    {
        photo: firebaseImage,
        name: "Firebase",
    },
    {
        photo: netlifyImage,
        name: "Netlify",
    },
    {
        photo: javaImage,
        name: "JavaScript",
    },
    {
        photo: nodeJsImage,
        name: "NodeJs",
    },
    {
        photo: expressJsImage,
        name: "ExpressJs",
    },
    {
        photo: googleImage,
        name: "Googling",
    },
    {
        photo: gitImage,
        name: "git",
    },
    {
        photo: gitHubImage,
        name: "GitHub",
    },
    {
        photo: chatGptImage,
        name: "ChatGpt",
    },

];

const Skills = () => {
    return (
        <div id='skills' className="w-11/12 mx-auto">
            <div className='mt-20'>
                <h1 className='text-center text-2xl md:text-5xl font-extrabold text-primary mb-4 dark:text-secondary'>Skills</h1>
                <p className='text-center px-6 md:px-0 text-xs md:text-base font-normal text-gray-600 mb-2 lg:mb-8 md:mb-8 dark:text-white'>
                    Here are some tools and technologies I work with.
                </p>
            </div>
            <div className="gap-5 md:gap-6 mt-6 grid grid-cols-4 md:grid-cols-5 w-11/12 md:w-6/12 mx-auto">
                {
                    ski.map((ski, index) => (
                        <div className="flex justify-center items-center flex-col space-y-[3px]">
                            <div className='md:w-15 md:h-15 w-12 h-12 p-3 flex items-center justify-center rounded-full bg-gray-200 shadow-md bg-gradient-to-r  dark:from-[rgba(0,0,0,0.8)] dark:to-[rgba(0,0,139,0.8)] text-white 
                   hover:scale-120  transition-transform duration-300 cursor-pointer'>
                                <img src={ski.photo} alt="reactImage" />
                            </div>
                            <p className="dark:text-white">{ski.name}</p>
                        </div>

                    ))
                }

                {/* Facebook */}
                {/* <div className="flex justify-center items-center flex-col space-y-[3px]">
                    <div className='w-12 h-12 p-2 flex items-center justify-center rounded-full bg-gray-200 shadow-md bg-gradient-to-r  dark:from-[rgba(0,0,0,0.8)] dark:to-[rgba(0,0,139,0.8)] text-white 
                   hover:scale-120  transition-transform duration-300 cursor-pointer'>
                        <img src={reactImage} alt="reactImage" />
                    </div>
                    <p className="dark:text-white">React</p>
                </div> */}





            </div>
        </div>
    );
};

export default Skills;