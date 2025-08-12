import React, { useEffect } from 'react';
import { useLoaderData } from 'react-router';
import Faq from '../../components/Home/Faq';
import LetsGetStarted from '../../components/Home/LetsGetStarted';

import HeroVideo from '../../components/Home/HeroVideo';
import TestimonialSection from '../../components/Home/TestimonialSection';

import SocialLinksFront from '../../components/Home/SocialLinksFront';
import Skills from '../../components/Home/Skills';
import ContactInfo from '../../components/Home/ContactInfo';
import Projects from '../../components/Home/Projects';


const Home = ({ pageTitle }) => {
    const artifactsData = useLoaderData();

    useEffect(() => {
        document.title = pageTitle || 'CoinLeaf | Home'; // default pageTitle 
    }, [pageTitle]);
    return (
        <div className='dark:bg-black'>
            <HeroVideo></HeroVideo>
            <SocialLinksFront></SocialLinksFront>
            <Skills></Skills>

            <div data-aos="flip-up">
                <ContactInfo></ContactInfo>
            </div>
            <Projects></Projects>
            <Faq></Faq>
            <div data-aos="flip-right">
                <LetsGetStarted></LetsGetStarted>
            </div>
        </div>
    );
};

export default Home;