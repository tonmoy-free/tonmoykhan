import React from 'react';
import { Link } from 'react-router';


const LetsGetStarted = () => {
    return (
        <div className='h-auto py-16 md:h-[400px] bg-gradient-to-r from-blue-500 to-red-400 flex flex-col justify-center items-center space-y-6    px-4 text-center'>
            <h1 className='text-xl md:text-xl lg:text-3xl font-semibold text-white dark:text-white'>
                Why should we hire you?
            </h1>
            <p className='text-base md:text-lg lg:text-xl font-medium text-white max-w-xl'>
                💬 I am hardworking and a fast learner, able to adapt quickly to new challenges. Known for being reliable and independent, I take ownership of my work and complete it with dedication, integrity, and attention to detail.
                "I don’t just get the job done — I get it done right."

            </p>

        </div>
    );
};

export default LetsGetStarted;