import React from "react";
import { Link } from "react-router-dom";
import coinImage from "../../assets/photo/coin.png";
import artileafImage from "../../assets/photo/artileaf.png";
import greenleafImage from "../../assets/photo/greenleaf.png";

const projects = [
    {
        id: 1,
        name: "CoinLeaf",
        image: coinImage,
        stack: ["React.js", "TailwindCSS", "MongoDB", "Node.js","Express.js",],
        shortDescription:
            "CoinLeaf is a secure, responsive micro-task and earning platform where users can complete small jobs — like submissions, verifications, or content-based tasks — and earn digital coins. Whether you're a task buyer or a worker.",
    },
    {
        id: 2,
        name: "ArtiLeaf",
        image: artileafImage,
        stack: ["React.js", "TailwindCSS", "MongoDB", "Node.js","Express.js",],
        shortDescription:
            "ArtiLeaf is a responsive and user-friendly web app for exploring and managing historical artifacts. Users can browse famous items like the Rosetta Stone, add their own entries, like artifacts, and track personal contributions — all through an intuitive interface designed for history enthusiasts.",
    },
    {
        id: 3,
        name: "GreenLeaf",
        image: greenleafImage,
        stack: ["React.js", "TailwindCSS", "MongoDB", "Node.js","Express.js",],
        shortDescription:
            "GreenLeaf is a modern, responsive, and intuitive plant management system, specially designed for Bonsai enthusiasts — but perfect for managing all kinds of plants. It helps users monitor plant health, manage daily care routines, and track essential tasks like watering, fertilizing, and more.",
    },
];

const Projects = () => {
    return (
        <div id="projects" className="w-11/12 mx-auto my-20">
            <h1 className="text-center text-3xl md:text-5xl font-extrabold text-primary mb-4 dark:text-secondary">
                Projects
            </h1>
            <p className="text-center text-gray-600 dark:text-white mb-10">
                Here are some of my featured projects showcasing my skills and expertise.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 cursor-pointer">
                {projects.map((project) => (
                    <div
                        key={project.id}
                        className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl overflow-hidden transition-transform hover:scale-105"
                    >
                        <img src={project.image} alt={project.name} className="w-full h-48 " />
                        <div className="p-5">
                            <h2 className="text-xl font-bold dark:text-white">{project.name}</h2>
                            <p className="text-gray-600 dark:text-gray-300 text-sm mt-2">
                                {
                                    project.shortDescription.length > 100
                                        ? project.shortDescription.slice(0, 200) + "..."
                                        : project.shortDescription
                                }

                            </p>
                            <div className="flex flex-wrap gap-2 mt-3">
                                {project.stack.map((tech, index) => (
                                    <span
                                        key={index}
                                        className="px-3 py-1 text-xs bg-primary text-white rounded-full dark:bg-secondary"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                            <Link to={`/project-details/${project.id}`}>
                                <button className="mt-5 w-full px-6 py-3 bg-primary hover:bg-secondary text-white font-semibold rounded-lg transition duration-300 cursor-pointer">
                                    View More
                                </button>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Projects;
