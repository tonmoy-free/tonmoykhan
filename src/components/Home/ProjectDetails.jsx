import React from "react";
import { useParams, Link } from "react-router-dom";
import coinImage from "../../assets/photo/coin.png";
import artileafImage from "../../assets/photo/artileaf.png";
import greenleafImage from "../../assets/photo/greenleaf.png";

const projectData = {
    1: {
        id: 1,
        name: "CoinLeaf",
        image: coinImage,
        stack: ["React.js", "TailwindCSS", "MongoDB", "Node.js"],
        description:
            "CoinLeaf is a secure, responsive micro-task and earning platform where users can complete small jobs — like submissions, verifications, or content-based tasks — and earn digital coins. Whether you're a task buyer or a worker.",
        liveLink: "https://coinleaf-21397.web.app/",
        githubLink: "https://github.com/tonmoy-free/coinleaf.client",
        challenges:
            "Handling real-time task updates and integrating multiple payment gateways was challenging.",
        futurePlans:
            "Plan to add AI-based task recommendations and a mobile app version.",
    },
    2: {
        id: 2,
        name: "ArtiLeaf",
        image: artileafImage,
        stack: ["React.js", "Express.js", "MongoDB"],
        description:
            "ArtiLeaf is a responsive and user-friendly web app for exploring and managing historical artifacts. Users can browse famous items like the Rosetta Stone, add their own entries, like artifacts, and track personal contributions — all through an intuitive interface designed for history enthusiasts.",
        liveLink: "https://artileaf-8a578.web.app/",
        githubLink: "https://github.com/tonmoy-free/artileaf.clientt",
        challenges:
            "Optimizing search speed for large product databases was a challenge.",
        futurePlans:
            "Add multi-language support and AI-based product recommendations.",
    },
    3: {
        id: 3,
        name: "GreenLeaf",
        image: greenleafImage,
        stack: ["React.js", "Firebase", "TailwindCSS"],
        description:
            "GreenLeaf is a modern, responsive, and intuitive plant management system, specially designed for Bonsai enthusiasts — but perfect for managing all kinds of plants. It helps users monitor plant health, manage daily care routines, and track essential tasks like watering, fertilizing, and more.",
        liveLink: "https://fir-first-auth-4a36c.web.app/",
        githubLink: "https://github.com/tonmoy-free/greenleaf-main/tree/main/greenleaf-client",
        challenges:
            "Integrating live location tracking for orders in real-time was complex.",
        futurePlans:
            "Expand to multiple cities and add a rider tracking feature.",
    },
};

const ProjectDetails = () => {
    const { id } = useParams();
    const project = projectData[id];
    console.log(project)

    if (!project) {
        return <h1 className="text-center mt-20">Project not found</h1>;
    }

    return (
        <div className="w-11/12 mx-auto pt-10">
            <img src={project.image} alt={project.name} className="w-full h-full  rounded-lg" />
            <h1 className="text-3xl font-bold mt-5 dark:text-white">{project.name}</h1>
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
            <p className="mt-5 text-gray-700 dark:text-gray-300">{project.description}</p>
            <p className="mt-3"><strong>Challenges:</strong> {project.challenges}</p>
            <p className="mt-3"><strong>Future Plans:</strong> {project.futurePlans}</p>

            <div className="flex gap-4 mt-5">
                <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                >
                    Live Project
                </a>
                <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900"
                >
                    GitHub Repo
                </a>
            </div>

            <Link to="/" className="block mt-6 text-primary dark:text-secondary">
                ← Back to Projects
            </Link>
        </div>
    );
};

export default ProjectDetails;
