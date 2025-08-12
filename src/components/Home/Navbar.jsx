import React, { useContext, useEffect, useState } from 'react';
import coinLeafBlue from '../../assets/logo/coinLeafBlue.png'
import { NavLink } from 'react-router';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import coinLeafWhite from '../../assets/logo/coinLeafWhite.png'
import { AuthContext } from '../../provider/AuthProvider';
import { format } from 'date-fns';
import { Tooltip } from 'react-tooltip';
import { toast } from 'react-toastify';
import pImage from '../../assets/icon/profile.png';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import useAxios from '../../hooks/useAxios';
import { FaCoins } from 'react-icons/fa';
import useUserRole from '../../hooks/useUserRole';
import { Link } from 'react-scroll';

const Navbar = () => {
    const { logOut, user, loading } = useContext(AuthContext);
    const [userImage, setUserImage] = useState("");
    const today = new Date();
    const axiosInstance = useAxios();
    const queryClient = useQueryClient();
    const { role } = useUserRole();

    const userRole = role;

    const dashboardHome =
        userRole === "worker" ? "/dashboard/worker-home" :
            userRole === "buyer" ? "/dashboard/buyer-home" :
                userRole === "admin" ? "/dashboard/admin-home" :
                    "/";

    //user data fetch for auth login user
    const { data: users = [], isLoading } = useQuery({
        queryKey: ['users'],
        queryFn: async () => {
            const res = await axiosInstance.get(`/users/${user.email}`);
            return res.data;
        },
    });
    // Format as "dd-MM-yyyy"
    const formattedDate = format(today, 'dd-MM-yyyy');
    useEffect(() => {
        if (user?.photoURL && user.photoURL !== userImage) {
            setUserImage(user.photoURL);
        }
    }, [user, userImage]);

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

    //When scrolled navbar transparent
    const [isScrolled, setIsScrolled] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50); // 50px scroll threshold
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);



    const link = (
        <>
            <li className="text-primary dark:text-white">
                <Link
                    to="home"
                    spy={true}
                    smooth={true}
                    offset={-80} // Adjust for fixed navbar height
                    duration={500}
                    activeClass="font-bold text-secondary"
                    className="cursor-pointer text-primary dark:text-white"
                >
                    Home
                </Link>
            </li>

            <li className="text-primary dark:text-white">
                <Link
                    to="social"
                    spy={true}
                    smooth={true}
                    offset={-80} // Adjust for fixed navbar height
                    duration={500}
                    activeClass="font-bold text-secondary"
                    className="cursor-pointer text-primary dark:text-white"
                >
                    Social Links
                </Link>
            </li>
            <li className="text-primary dark:text-white">
                <Link
                    to="skills"
                    spy={true}
                    smooth={true}
                    offset={-80} // Adjust for fixed navbar height
                    duration={500}
                    activeClass="font-bold text-secondary"
                    className="cursor-pointer text-primary dark:text-white"
                >
                    Skills
                </Link>
            </li>
            <li className="text-primary dark:text-white">
                <Link
                    to="contact"
                    spy={true}
                    smooth={true}
                    offset={-80} // Adjust for fixed navbar height
                    duration={500}
                    activeClass="font-bold text-secondary"
                    className="cursor-pointer text-primary dark:text-white"
                >
                    Contact
                </Link>
            </li>
            <li className="text-primary dark:text-white">
                <Link
                    to="projects"
                    spy={true}
                    smooth={true}
                    offset={-80} // Adjust for fixed navbar height
                    duration={500}
                    activeClass="font-bold text-secondary"
                    className="cursor-pointer text-primary dark:text-white"
                >
                    Projects
                </Link>
            </li>

            <li className="text-primary dark:text-white">
                <Link
                    to="about"
                    spy={true}
                    smooth={true}
                    offset={-80} // Adjust for fixed navbar height
                    duration={500}
                    activeClass="font-bold text-secondary"
                    className="cursor-pointer text-primary dark:text-white"
                >
                    About
                </Link>
            </li>


        </>
    )
    return (
        <>
            <div
                className={`sticky top-0 z-20 shadow-sm dark:border dark:border-b-secondary transition-all duration-500 ${isScrolled
                    ? "bg-gradient-to-r from-[rgba(173,216,230,0.8)] to-[rgba(255,182,193,0.8)]  dark:from-[rgba(0,0,0,0.8)] dark:to-[rgba(0,0,139,0.8)]"
                    : "bg-gradient-to-r from-blue-100 to-red-100 dark:from-black dark:to-blue-900"
                    }`}
            >
                <div className='w-11/12 mx-auto'>
                    <div className="navbar ">
                        <div className="navbar-start">
                            <div className="dropdown">
                                <div tabIndex={0} role="button" className=" lg:hidden">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                                </div>
                                <ul
                                    tabIndex={0}
                                    className="menu menu-sm dropdown-content dark:bg-black bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                                    {link}

                                </ul>
                            </div>
                            <div>
                                {
                                    isDark ?
                                        <Link to="/"><span className='text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent'>MD.TK</span></Link>
                                        :
                                        <Link to="/"><span className='text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent'>MD.TK</span></Link>
                                }
                            </div>
                        </div>
                        <div className="navbar-center hidden lg:flex">
                            <ul className="menu menu-horizontal px-1">
                                {link}
                            </ul>
                        </div>
                        <div className="navbar-end">
                            <div className='pl-5'>
                                <ThemeToggle></ThemeToggle>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;