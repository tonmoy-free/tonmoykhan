import React, { useEffect } from 'react';
import Navbar from '../../components/Home/Navbar';
import { Outlet } from 'react-router';
import FooterOne from '../../components/Footer/FooterOne';
import SocialLinks from '../../components/SocialLinks';

const HomeLayouts = () => {

    return (
        <div className='dark:bg-black relative'>
            <Navbar></Navbar>
            <div className=' dark:bg-gradient-to-r dark:from-gray-900 dark:to-gray-800 bg-gradient-to-r from-blue-100 to-red-100'>
                <Outlet></Outlet>
            </div>
            <FooterOne></FooterOne>
            <SocialLinks></SocialLinks>
        </div>
    );
};

export default HomeLayouts;