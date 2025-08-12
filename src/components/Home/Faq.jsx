import React, { useEffect, useState } from 'react';
import faqG from '../../assets/photo/faqG.gif';
import faDark from '../../assets/lottie/faq.json';
import Lottie from 'lottie-react';

const Faq = () => {
    // Dark mode toggle
    const [isDark, setIsDark] = useState(false);
    useEffect(() => {
        const root = document.documentElement;
        const isDarkMode = root.classList.contains('dark');
        setIsDark(isDarkMode);

        // Optional: Listen for class changes (e.g., user toggles theme)
        const observer = new MutationObserver(() => {
            setIsDark(root.classList.contains('dark'));
        });
        observer.observe(root, { attributes: true, attributeFilter: ['class'] });

        return () => observer.disconnect();
    }, []);
    return (

        <div id="about"className="scroll w-11/12 mx-auto mt-0 md:mt-18 lg:mt-10 ">

            <div className='mt-20'>
                <h1 className='text-center text-2xl md:text-5xl font-extrabold text-primary mb-4 dark:text-secondary'>About Me</h1>
                <p className='text-center px-6 md:px-0 text-xs md:text-base font-normal text-gray-600 mb-2 lg:mb-8 md:mb-8 dark:text-white'>
                    Get to Know Me
                </p>
            </div>
            <div className="hero-content flex p-6">

                <div className="text-center lg:text-left flex-1 hidden md:block">
                    {/* <img className='' src={FAQ} alt="" /> */}
                    {
                        isDark ?
                            // <img className='' src={FAQDark} alt="" />
                            <Lottie style={{ width: '500px' }} animationData={faDark} loop={true}></Lottie>
                            :
                            <Lottie style={{ width: '500px' }} animationData={faDark} loop={true}></Lottie>
                    }
                </div>

                <div className=" w-full  shadow-2xl flex-1 rounded-2xl p-5">
                    <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        I come from a background in account management with over 10 years of
                        experience, but my passion for technology inspired me to transition
                        into web development. Since childhood, I’ve been fascinated by
                        electronics and solving technical problems.
                    </p>
                    <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        My programming journey began when I decided to pursue my interest in
                        technology through the Programming-Hero course. Since then, I have
                        gained skills in HTML, CSS,firebase , JavaScript, React.js, and MongoDB by
                        building real-world projects. I enjoy creating applications that are
                        functional, user-friendly, and visually appealing.
                    </p>
                    <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        The type of work I enjoy most involves problem-solving, learning new
                        technologies, and turning ideas into working solutions. I take pride
                        in crafting applications that improve user experiences and solve
                        real-world challenges.
                    </p>
                    <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        Outside of programming, I enjoy exploring the latest tech trends,
                        tinkering with electronics, and spending quality time with  family. I also like watching tech reviews,reading online  reading about
                        innovations, and occasionally traveling to experience new cultures.
                    </p>
                    <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                        My personality is a mix of curiosity, persistence, and creativity.
                        Whether it’s coding, learning, or exploring, I approach each new
                        challenge with enthusiasm and a willingness to grow.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Faq;