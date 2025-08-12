import React, { useEffect, useState } from 'react';
import LogoBlue from '../Logo/LogoBlue';
import { IoMdInformationCircleOutline } from 'react-icons/io';
import { GrLocation } from 'react-icons/gr';
import { IoCallOutline } from 'react-icons/io5';
import { LuSend } from 'react-icons/lu';
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaSquareFacebook } from "react-icons/fa6";
import LogoWhite from '../Logo/LogoWhite';
import { Link } from 'react-router';

const FooterOne = () => {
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
        <footer className="px-4 divide-y dark:bg-black dark:text-white bg-blue-100">
            <div className="py-6 text-sm text-center dark:text-white animate-pulse">
                Made with ❤️ by MD.Tonmoy Khan
            </div>
            <div className="py-6 text-sm text-center dark:text-white">© 2025 MD.Tonmoy Khan All rights reserved.</div>
        </footer>
    );
};

export default FooterOne;