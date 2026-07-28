import { FaDownload, FaExternalLinkAlt, FaGithub, FaInstagramSquare, FaLinkedin, FaMapMarkerAlt, FaNodeJs, FaPhone, FaReact } from "react-icons/fa";
import { MdAccessTime, MdOutlineAlternateEmail, MdOutlineEmail } from "react-icons/md";
import { SiArduino, SiBootstrap, SiCss3, SiEjs, SiEspressif, SiExpress, SiFramer, SiGit, SiHtml5, SiJavascript, SiMongodb, SiNextdotjs, SiNumpy, SiOpencv, SiPlotly, SiPython, SiRender, SiShadcnui, SiSocketdotio, SiTailwindcss, SiThreedotjs, SiTypescript, SiVercel } from "react-icons/si";
import type { Education } from "../types";

const emailAddress = "Shivanshuchimaniya77@gmail.com";
const githubBtn = "border-blue-500/50 bg-blue-500/20 hover:bg-blue-500/30";
const LiveDemoBtn = "border-white/20 bg-white/10 hover:bg-white/20";

export const myInfo = {
    firstName: "Shivanshu",
    name: "Shivanshu Chimaniya",
    alias: "Shivanshu",
    title: "Software Guy",
    pfp: {
        url: "/PassportSizePhoto2.JPG",
        alt: "COOL ASF HANDSOME-EST GUY WHO SHOULD BE HIRED RIGHT THIS SECOND, ITS JUST MY PICTURE"
    },
    email: {
        name: "Email",
        address: emailAddress,
        children: <MdOutlineAlternateEmail className="size-8 font-normal text-[#46EDD5]" />
    },

    skills: [
        {
            name: "MongoDB",
            children: <SiMongodb className="size-8" />,
            iconColor: "text-white",
            textColor: "text-white",
            bgColor: "bg-[#00684a]",
            className: "",
        },
        {
            name: "Express",
            children: <SiExpress className="size-8" />,
            iconColor: "text-white",
            textColor: "text-white",
            bgColor: "bg-[#0c0c0c]",
            className: "",
        },
        {
            name: "React",
            children: <FaReact className="size-8" />,
            iconColor: "text-[#58C4DC]",
            textColor: "text-[#fff]",
            bgColor: "bg-[#000]",
            className: "",
        },
        {
            name: "NodeJS",
            children: <FaNodeJs className="size-8" />,
            iconColor: "text-black",
            textColor: "text-white",
            bgColor: "bg-[#2c682c]",
            className: "",
        },
        {
            name: "Java",
            children: <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="40" height="40" viewBox="0 0 48 48">
                <path fill="#F44336" d="M23.65,24.898c-0.998-1.609-1.722-2.943-2.725-5.455C19.229,15.2,31.24,11.366,26.37,3.999c2.111,5.089-7.577,8.235-8.477,12.473C17.07,20.37,23.645,24.898,23.65,24.898z"></path><path fill="#F44336" d="M23.878,17.27c-0.192,2.516,2.229,3.857,2.299,5.695c0.056,1.496-1.447,2.743-1.447,2.743s2.728-0.536,3.579-2.818c0.945-2.534-1.834-4.269-1.548-6.298c0.267-1.938,6.031-5.543,6.031-5.543S24.311,11.611,23.878,17.27z"></path><g><path fill="#1565C0" d="M32.084 25.055c1.754-.394 3.233.723 3.233 2.01 0 2.901-4.021 5.643-4.021 5.643s6.225-.742 6.225-5.505C37.521 24.053 34.464 23.266 32.084 25.055zM29.129 27.395c0 0 1.941-1.383 2.458-1.902-4.763 1.011-15.638 1.147-15.638.269 0-.809 3.507-1.638 3.507-1.638s-7.773-.112-7.773 2.181C11.683 28.695 21.858 28.866 29.129 27.395z"></path><path fill="#1565C0" d="M27.935,29.571c-4.509,1.499-12.814,1.02-10.354-0.993c-1.198,0-2.974,0.963-2.974,1.889c0,1.857,8.982,3.291,15.63,0.572L27.935,29.571z"></path><path fill="#1565C0" d="M18.686,32.739c-1.636,0-2.695,1.054-2.695,1.822c0,2.391,9.76,2.632,13.627,0.205l-2.458-1.632C24.271,34.404,17.014,34.579,18.686,32.739z"></path><path fill="#1565C0" d="M36.281,36.632c0-0.936-1.055-1.377-1.433-1.588c2.228,5.373-22.317,4.956-22.317,1.784c0-0.721,1.807-1.427,3.477-1.093l-1.42-0.839C11.26,34.374,9,35.837,9,37.017C9,42.52,36.281,42.255,36.281,36.632z"></path><path fill="#1565C0" d="M39,38.604c-4.146,4.095-14.659,5.587-25.231,3.057C24.341,46.164,38.95,43.628,39,38.604z"></path></g>
            </svg>,
            iconColor: "",
            textColor: "text-black",
            bgColor: "bg-[#F4F4F4]",
            className: "",
        },
        {
            name: "Firebase",
            children: <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="35" height="35" viewBox="0 0 48 48">
                <path fill="#ff8f00" d="M8,37L23.234,8.436c0.321-0.602,1.189-0.591,1.494,0.02L30,19L8,37z"></path><path fill="#ffa000" d="M8,36.992l5.546-34.199c0.145-0.895,1.347-1.089,1.767-0.285L26,22.992L8,36.992z"></path><path fill="#ff6f00" d="M8.008 36.986L8.208 36.829 25.737 22.488 20.793 13.012z"></path><path fill="#ffc400" d="M8,37l26.666-25.713c0.559-0.539,1.492-0.221,1.606,0.547L40,37l-15,8.743 c-0.609,0.342-1.352,0.342-1.961,0L8,37z"></path>
            </svg>,
            iconColor: "",
            textColor: "text-zinc-900",
            bgColor: "bg-[#1f1f1f]",
            className: "",
        },
        {
            name: "Socket.io",
            children: <SiSocketdotio className="size-8" />,
            iconColor: "text-zinc-900",
            textColor: "text-zinc-900",
            bgColor: "bg-[#FAF9F6]",
            className: "",
        },
        {
            name: "Tailwindcss",
            children: <SiTailwindcss className="size-8" />,
            iconColor: "text-[#00bcff]",
            textColor: "text-[#00bcff]",
            bgColor: "bg-[#030712]",
            className: "",
        },
    ],
    skillsSection: {
        Preferred: [
            {
                name: "MongoDB",
                children: <SiMongodb className="size-6" />,
                bgColor: "bg-[#00684a]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                name: "Express",
                children: <SiExpress className="size-6" />,
                bgColor: "bg-[#0c0c0c]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                name: "React",
                children: <FaReact className="size-6" />,

                bgColor: "bg-[#23272F]",
                iconColor: "text-[#58C4DC]",
                textColor: "text-[#fff]",
                className: "",
            },
            {
                name: "NodeJS",
                children: <FaNodeJs className="size-6" />,
                bgColor: "bg-[#2c682c]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                name: "Tailwind",
                children: <SiTailwindcss className="size-6" />,
                bgColor: "bg-[#030712] ",
                iconColor: "text-[#00bcff]",
                textColor: "text-[#fff]",
                className: "text-[5px]",
            },
        ],
        Learning: [
            {
                "name": "TypeScript",
                "children": <SiTypescript className="size-6" />,
                bgColor: "bg-[#3178c6]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",

            },
            {
                "name": "Next.js",
                "children": <SiNextdotjs className="size-6" />,
                bgColor: "bg-[#000]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                "name": "Three.js",
                "children": <SiThreedotjs className="size-6" />,
                bgColor: "bg-[#000]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                "name": "Framer",
                "children": <SiFramer className="size-6" />,
                bgColor: "bg-[#000]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                "name": "ShadCN/UI",
                "children": <SiShadcnui className="size-6" />,
                bgColor: "bg-[#000]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
        ],
        WorkedWith: [
            {
                name: "Firebase",
                children: <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="30" height="30" viewBox="0 0 48 48">
                    <path fill="#ff8f00" d="M8,37L23.234,8.436c0.321-0.602,1.189-0.591,1.494,0.02L30,19L8,37z"></path><path fill="#ffa000" d="M8,36.992l5.546-34.199c0.145-0.895,1.347-1.089,1.767-0.285L26,22.992L8,36.992z"></path><path fill="#ff6f00" d="M8.008 36.986L8.208 36.829 25.737 22.488 20.793 13.012z"></path><path fill="#ffc400" d="M8,37l26.666-25.713c0.559-0.539,1.492-0.221,1.606,0.547L40,37l-15,8.743 c-0.609,0.342-1.352,0.342-1.961,0L8,37z"></path>
                </svg>,
                bgColor: "bg-[#1f1f1f]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                "name": "ESP32",
                "children": <SiEspressif className="size-6" />,
                bgColor: "bg-[#e7352c]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                "name": "ESP8266",
                "children": <SiEspressif className="size-6" />,
                bgColor: "bg-[#e7352c]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                name: "Socket.io",
                children: <SiSocketdotio className="size-6" />,
                bgColor: "bg-[#FAF9F6]",
                iconColor: "text-zinc-900",
                textColor: "text-zinc-900",
                className: "",
            },
            {
                "name": "Arduino",
                "children": <SiArduino className="size-6" />,
                bgColor: "bg-[#00979d]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                name: "Java",
                children: <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="30" height="30" viewBox="0 0 48 48">
                    <path fill="#F44336" d="M23.65,24.898c-0.998-1.609-1.722-2.943-2.725-5.455C19.229,15.2,31.24,11.366,26.37,3.999c2.111,5.089-7.577,8.235-8.477,12.473C17.07,20.37,23.645,24.898,23.65,24.898z"></path><path fill="#F44336" d="M23.878,17.27c-0.192,2.516,2.229,3.857,2.299,5.695c0.056,1.496-1.447,2.743-1.447,2.743s2.728-0.536,3.579-2.818c0.945-2.534-1.834-4.269-1.548-6.298c0.267-1.938,6.031-5.543,6.031-5.543S24.311,11.611,23.878,17.27z"></path><g><path fill="#1565C0" d="M32.084 25.055c1.754-.394 3.233.723 3.233 2.01 0 2.901-4.021 5.643-4.021 5.643s6.225-.742 6.225-5.505C37.521 24.053 34.464 23.266 32.084 25.055zM29.129 27.395c0 0 1.941-1.383 2.458-1.902-4.763 1.011-15.638 1.147-15.638.269 0-.809 3.507-1.638 3.507-1.638s-7.773-.112-7.773 2.181C11.683 28.695 21.858 28.866 29.129 27.395z"></path><path fill="#1565C0" d="M27.935,29.571c-4.509,1.499-12.814,1.02-10.354-0.993c-1.198,0-2.974,0.963-2.974,1.889c0,1.857,8.982,3.291,15.63,0.572L27.935,29.571z"></path><path fill="#1565C0" d="M18.686,32.739c-1.636,0-2.695,1.054-2.695,1.822c0,2.391,9.76,2.632,13.627,0.205l-2.458-1.632C24.271,34.404,17.014,34.579,18.686,32.739z"></path><path fill="#1565C0" d="M36.281,36.632c0-0.936-1.055-1.377-1.433-1.588c2.228,5.373-22.317,4.956-22.317,1.784c0-0.721,1.807-1.427,3.477-1.093l-1.42-0.839C11.26,34.374,9,35.837,9,37.017C9,42.52,36.281,42.255,36.281,36.632z"></path><path fill="#1565C0" d="M39,38.604c-4.146,4.095-14.659,5.587-25.231,3.057C24.341,46.164,38.95,43.628,39,38.604z"></path></g>
                </svg>,
                bgColor: "bg-[#F4F4F4]",
                iconColor: "text-black",
                textColor: "text-black",
                className: "",
            },
            {
                "name": "HTML",
                "children": <SiHtml5 className="size-6" />,
                bgColor: "bg-[#e34c26]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                "name": "CSS",
                "children": <SiCss3 className="size-6" />,
                bgColor: "bg-[#264de4]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                "name": "JavaScript",
                "children": <SiJavascript className="size-6" />,
                bgColor: "bg-[#F7E025]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                "name": "Bootstrap",
                "children": <SiBootstrap className="size-6" />,
                bgColor: "bg-[#7952b3]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                "name": "EJS",
                "children": <SiEjs className="size-6" />,
                bgColor: "bg-[#a91e50]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                "name": "Git",
                "children": <SiGit className="size-6" />,
                bgColor: "bg-[#f1502f]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                "name": "Vercel",
                "children": <SiVercel className="size-6" />,
                bgColor: "bg-[#000]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                "name": "Render",
                "children": <SiRender className="size-6" />,
                bgColor: "bg-[#000]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                "name": "Python",
                "children": <SiPython className="size-6" />,
                bgColor: "bg-[#3776ab]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                "name": "NumPy",
                "children": <SiNumpy className="size-6" />,
                bgColor: "bg-[#013243]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                "name": "OpenCV",
                "children": <SiOpencv className="size-6" />,
                bgColor: "bg-[#5c3ee8]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
            {
                "name": "Matplotlib",
                "children": <SiPlotly className="size-6" />,
                bgColor: "bg-[#3f4f75]",
                iconColor: "text-white",
                textColor: "text-white",
                className: "",
            },
        ]
        ,
    },
    socials: [
        {
            name: "Github",
            children: <FaGithub className="size-10" />,
            link: "https://github.com/Shivanshu-Chimaniya",
            bgColor: "bg-[#010409]",
            iconColor: "text-[#F0F6FC]",
            textColor: "text-[#fff]",
            className: "",
            text: "",
        }, {
            name: "LinkedIn",
            children: <FaLinkedin className="size-10 text-[#fff]" />,
            link: "https://www.linkedin.com/in/shivanshu-chimaniya/",
            bgColor: "bg-[#0A66C2]",
            iconColor: "text-[#fff]",
            textColor: "",
            className: "",
        }, {
            name: "LeetCode",
            children: <img width="40" height="40" src="https://img.icons8.com/external-tal-revivo-shadow-tal-revivo/24/external-level-up-your-coding-skills-and-quickly-land-a-job-logo-shadow-tal-revivo.png" alt="external-level-up-your-coding-skills-and-quickly-land-a-job-logo-shadow-tal-revivo" />,
            link: "https://leetcode.com/u/ShivanshuChimaniya",
            bgColor: "bg-[#fff]",
            iconColor: "text-[#272727]",
            textColor: "",
            className: "",
        }, {
            name: "Instagram",
            children: <FaInstagramSquare className="size-10" />,
            link: "https://www.instagram.com/shivanshu_1221/",
            bgColor: "bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400",
            iconColor: "text-[#F9FBF9]",
            textColor: "",
            className: "",
        },

    ],
    projects: [
        {
            title: "Elara",
            description: "An AI-powered interview simulation platform built with React and Tailwind CSS. Users upload resumes, answer video/audio questions, and receive smart feedback.",
            icon: <img src="/projects/ElaraLogo.png" className="max-[600px]:w-8 max-[600px]:h-8" />,
            status: "Live",
            links: [
                {
                    name: "Github",
                    link: "https://github.com/Shivanshu-Chimaniya/minor-project",
                    icon: <FaGithub className="text-sm" />,
                    className: githubBtn,
                },
                {
                    name: "Live Demo",
                    link: "https://minor-project-dun.vercel.app/",
                    icon: <FaExternalLinkAlt className="text-sm" />,
                    className: LiveDemoBtn,
                },
            ],
            technologies: ["React", "Tailwind CSS", "MongoDB", "Gemini AI", "Node.js"],
            image: {
                url: "/projects/Elara.png",
                alt: "Screenshot",
                hash: "L24.Peob9Fof.AjBaioJ00aG-?of"
            },
        },
        {
            title: "HandCricket",
            description: "A multiplayer hand-cricket web game built with React, Vite and real-time backend. Users can bat or bowl turns, play live matches.",
            icon: <img src="/projects/HandCricketLogo.png" className="h-10 w-10 object-contain max-[600px]:w-8 max-[600px]:h-8" />,
            status: "Live",
            links: [
                {
                    name: "Github",
                    link: "https://github.com/Shivanshu-Chimaniya/handcricket-frontend",
                    icon: <FaGithub className="text-sm" />,
                    className: githubBtn,
                },
                {
                    name: "Live Demo",
                    link: "https://handcricket-frontend.vercel.app",
                    icon: <FaExternalLinkAlt className="text-sm" />,
                    className: LiveDemoBtn,
                },
            ],
            technologies: ["React", "WebSockets", "Vite", "Node.js", "Socket.io"],
            image: {
                url: "/projects/HandCricket.png",
                alt: "Screenshot",
            },
        },
        {
            title: "WanderLust",
            description: "An Airbnb-style travel booking clone featuring user authentication, listing management, reviews, and mock booking.",
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 max-[600px]:w-8 max-[600px]:h-8" viewBox="0 0 512 512">
                <path fill="#ff385c" d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zm50.7-186.9L162.4 380.6c-19.4 7.5-38.5-11.6-31-31l55.5-144.3c3.3-8.5 9.9-15.1 18.4-18.4l144.3-55.5c19.4-7.5 38.5 11.6 31 31L325.1 306.7c-3.2 8.5-9.9 15.1-18.4 18.4zM288 256a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z" />
            </svg>/* <!--!Font Awesome Free 6.5.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--> */,
            status: "Live",
            links: [
                {
                    name: "Github",
                    link: "https://github.com/Shivanshu-Chimaniya/WanderLust",
                    icon: <FaGithub className="text-sm" />,
                    className: githubBtn,
                },
                {
                    name: "Live Demo",
                    link: "https://wanderlust-8w82.onrender.com/",
                    icon: <FaExternalLinkAlt className="text-sm" />,
                    className: LiveDemoBtn,
                },
            ],
            technologies: ["Node.js", "Express", "MongoDB", "EJS", "Bootstrap"],
            image: {
                url: "/projects/WanderLust.png",
                alt: "Screenshot",
            },
        },
        {
            title: "3D-Scanner",
            description: "A modular 3D scanning system combining an ESP8266/ESP32 stepper-motor controlled scanner and a Flask-based web interface.",
            icon: "📷",
            status: "idle",
            links: [
                {
                    name: "Github",
                    link: "https://github.com/Shivanshu-Chimaniya/3D-Scanner",
                    icon: <FaGithub className="text-sm" />,
                    className: githubBtn,
                },
            ],
            technologies: ["ESP32", "ESP8266", "Python", "Flask", "HTML", "CSS", "JavaScript"],
            image: {
                url: "/projects/3DScanner.png",
                alt: "Screenshot",
            },
        },
        {
            title: "Portfolio",
            description: "An interactive personal portfolio built with React and Tailwind CSS, showcasing my skills, projects, and professional journey in a responsive, modern design.",
            icon: <img src="/projects/PersonalPortfolioLogo.svg" />,
            status: "Live",
            links: [
                {
                    name: "Github",
                    link: "https://github.com/Shivanshu-Chimaniya/Portfolio",
                    icon: <FaGithub className="text-sm" />,
                    className: githubBtn,
                },
                {
                    name: "Live Demo",
                    link: "https://shivanshu-chimaniya-portfolio.vercel.app/",
                    icon: <FaExternalLinkAlt className="text-sm" />,
                    className: LiveDemoBtn,
                },
            ],
            technologies: ["React", "Tailwind", "Typescript"],
            image: {
                url: "/projects/PersonalProfolio.png",
                alt: "Screenshot",
            },
        },
        {
            title: "Chronexa",
            description: "A time-capsule sharing platform built with React, Vite, and JavaScript. Users can create searchable capsules to store messages for the future.",
            icon: <MdAccessTime className="h-10 w-10 max-[600px]:w-8 max-[600px]:h-8" />,
            status: "idle",
            links: [
                {
                    name: "Github",
                    link: "https://github.com/Shivanshu-Chimaniya/Chronexa",
                    icon: <FaGithub className="text-sm" />,
                    className: githubBtn,
                },
                {
                    name: "Live Demo",
                    link: "https://shivanshu-chimaniya.github.io/Chronexa/",
                    icon: <FaExternalLinkAlt className="text-sm" />,
                    className: LiveDemoBtn,
                },
            ],
            technologies: ["React", "JavaScript", "Vite", "CSS"],
            image: {
                url: "/projects/Chronexa.png",
                alt: "Screenshot",
            },
        },
        {
            title: "ResumeBuilder",
            description: "A static resume-generation tool with customizable templates for freshers, intermediate and experienced profiles.",
            icon: "📄",
            status: "idle",
            links: [
                {
                    name: "Github",
                    link: "https://github.com/Shivanshu-Chimaniya/ResumeBuilder",
                    icon: <FaGithub className="text-sm" />,
                    className: githubBtn,
                },
            ],
            technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
        },

    ],
    contact: {
        icon: <MdOutlineEmail className="size-10 text-gray-300" />,
        title: "Contact Me",
        description: "I'm always open to new opportunities and collaborations. Feel free to reach out through any of my available channels:",
        phone: {
            name: "Phone",
            value: "+91 8602622760",
            link: "tel:+918602622760",
            children: <FaPhone className="size-8 text-[#4ade80]" />
        },
        email: {
            name: "Email",
            address: emailAddress,
            link: `https://mail.google.com/mail/?view=cm&to=${emailAddress}&su=Let's%20Connect&body=Hi%20there%2C%0AI%20just%20wanted%20to%20get%20in%20touch%20with%20you.`,
            value:
                <>
                    <>
                        ShivanshuChimaniya
                    </>
                    <>
                        77
                    </>
                    <br />
                    @gmail.com
                </>,
            children: <MdOutlineAlternateEmail className="size-8 text-[#46EDD5]" />
        },
        github: {
            name: "GitHub",
            value:
                <>
                    github.com/
                    <br />
                    Shivanshu-Chimaniya
                </>,
            link: "https://github.com/Shivanshu-Chimaniya",
            children: <FaGithub className="size-8 text-text" />
        },
        instagram: {
            name: "Instagram",
            value: "@shivanshu_1221",
            link: "https://www.instagram.com/shivanshu_1221/",
            children: <FaInstagramSquare className="size-8 text-[#E4405F]" />
        },
        linkedIn: {
            name: "LinkedIn",
            value: "Shivanshu-Chimahiya",
            link: "https://www.linkedin.com/in/shivanshu-chimaniya/",
            children: <FaLinkedin className="size-8 text-[#0A66C2]" />
        },
        resume: {
            name: "Download CV",
            link: "Resume.pdf",
            value: "Resume.pdf",
            children: <FaDownload className="size-8 text-[#fbbf24]" />
        },
        location: {
            name: "Location",
            value: "Indore, India",
            link: "https://www.google.com/maps?q=22.7196,75.8577&z=15",
            children: <FaMapMarkerAlt className="size-8 text-[#ef4444]" />
        }
    },
    experience: {
        work: [
            {
                title: "SDE Intern",
                company: "GrapplTech",
                location: "Remote",
                dateRange: "SEPT, 2024",
                description:
                    "Created a reusable hero section template with a focus on accessibility and responsiveness. Also worked on Chronexa — "
                    + "a personal side project developed during the internship, Prioritized component reusability, user authentication, and clean UI/UX design",
                skills: ["React", "Node.js", "Firebase", "JavaScript", "Tailwind", "MUI"],
            },
            {
                title: "Full Stack Developer Intern",
                company: "Cognizify",
                location: "Virtual",
                dateRange: "AUG, 2025",
                description:
                    "Worked as a full stack developer intern contributing to both frontend and backend of various projects. Collaborated on "
                    + "building scalable features and refining user experience.",
                skills: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS", "JavaScript"],
            },
        ],

    },
    education: [
        {
            degreeTitle: "B.Tech. in Computer Science",
            institution: "Ujjain Engineering College",
            location: "Ujjain, India",
            dateRange: "2022 - 2026",
            topics: [
                "Data Structures and Algorithms",
                "Web Development",
                "Database Management Systems",
                "Software Engineering",
                "Computer Networks",
                "Operating Systems",
                "Object-Oriented Programming",
                "Distributed Systems",
            ],
            current: true,
        },
        {
            degreeTitle: "Higher School",
            institution: "K. V.",
            location: "Itarsi, India",
            dateRange: "2021",
        },
    ] as Education[],
    certifications: [
        {
            title: "DSA in Java",
            date: "Jan-2023",
            description:
                "Java programming, algorithms, and data structures implementation.",
            url: "https://drive.google.com/file/d/1RRp9J2euOHMtDl1mSls2NV5mwL6ihco_/view",
            image: {
                url: "/certificates/certificate-alpha.jpg",
                alt: "Certificate",
            }
        },
        {
            title: "Full Stack Web Development",
            date: "May-2025",
            description:
                "MERN stack development, including git, render with hands-on project experience.",
            url: "https://drive.google.com/file/d/1r_uwglZUd0p4X4pzymsVfbRHPkanU1D2/view",
            image: {
                url: "/certificates/certificate-delta.jpg",
                alt: "Screenshot",
            },
        },
    ],
};

export const code = {
    code: `
from datetime import date, datetime, timedelta

# ============================================================
# DATA MODELS
# ============================================================

class User:
    def __init__(self, user_id, username, password, phone, email,
                 address1, address2, city, state, country, zipcode, dob):
        self.user_id = user_id
        self.username = username
        self.password = password
        self.phone = phone
        self.email = email
        self.address1 = address1
        self.address2 = address2
        self.city = city
        self.state = state
        self.country = country
        self.zipcode = zipcode
        self.dob = dob
        self.role = "Customer"
        self.user_category = ""  # Silver / Gold / Platinum - set later by admin/business logic


class Carrier:
    def __init__(self, carrier_id, carrier_name, airfare_amount,
                 disc_30, disc_60, disc_90, bulk_discount,
                 refund_2d, refund_10d, refund_20d,
                 silver_disc, gold_disc, platinum_disc):
        self.carrier_id = carrier_id
        self.carrier_name = carrier_name
        self.airfare_amount = airfare_amount
        self.disc_30 = disc_30
        self.disc_60 = disc_60
        self.disc_90 = disc_90
        self.bulk_discount = bulk_discount
        self.refund_2d = refund_2d
        self.refund_10d = refund_10d
        self.refund_20d = refund_20d
        self.silver_disc = silver_disc
        self.gold_disc = gold_disc
        self.platinum_disc = platinum_disc


class Booking:
    def __init__(self, booking_id, user_id, carrier_id, ticket_count,
                 seat_category, customer_category, travel_date,
                 booking_date, total_amount):
        self.booking_id = booking_id
        self.user_id = user_id
        self.carrier_id = carrier_id
        self.ticket_count = ticket_count
        self.seat_category = seat_category
        self.customer_category = customer_category
        self.travel_date = travel_date
        self.booking_date = booking_date
        self.total_amount = total_amount
        self.cancelled = False


# ============================================================
# GLOBAL IN-MEMORY STORAGE
# ============================================================

users = []
carriers = []
bookings = []

_next_user_id = 1
_next_carrier_id = 1
_next_booking_id = 1

ADMIN_USERID = "admin"
ADMIN_PASSWORD = "admin123"


def next_user_id():
    global _next_user_id
    v = _next_user_id
    _next_user_id += 1
    return v


def next_carrier_id():
    global _next_carrier_id
    v = _next_carrier_id
    _next_carrier_id += 1
    return v


def next_booking_id():
    global _next_booking_id
    v = _next_booking_id
    _next_booking_id += 1
    return v


# ============================================================
# INPUT HELPERS
# ============================================================

def input_str(prompt):
    return input(prompt).strip()


def input_int(prompt):
    while True:
        val = input(prompt).strip()
        try:
            return int(val)
        except ValueError:
            print("  Please enter a valid whole number.")


def input_float(prompt):
    while True:
        val = input(prompt).strip()
        try:
            return float(val)
        except ValueError:
            print("  Please enter a valid number.")


def input_date(prompt):
    while True:
        val = input(prompt + " (DD-MM-YYYY): ").strip()
        try:
            return datetime.strptime(val, "%d-%m-%Y").date()
        except ValueError:
            print("  Please enter the date in DD-MM-YYYY format.")


def find_user(user_id):
    for u in users:
        if u.user_id == user_id:
            return u
    return None


def find_carrier(carrier_id):
    for c in carriers:
        if c.carrier_id == carrier_id:
            return c
    return None


def find_booking(booking_id):
    for b in bookings:
        if b.booking_id == booking_id:
            return b
    return None


# ============================================================
# ADMIN FEATURES (US002, US006, US007, US008, US011)
# ============================================================

def add_carrier():
    print("\n--- Add Carrier ---")
    name = input_str("Carrier Name: ")
    airfare = input_float("Base Airfare Amount: ")
    disc_30 = input_float("Discount % for 30 Days Advance Booking: ")
    disc_60 = input_float("Discount % for 60 Days Advance Booking: ")
    disc_90 = input_float("Discount % for 90 Days Advance Booking: ")
    bulk_discount = input_float("Bulk Booking Discount % (10+ tickets in one booking): ")
    refund_2d = input_float("Refund % for Cancellation within 2 Days Before Travel: ")
    refund_10d = input_float("Refund % for Cancellation 10 Days Before Travel: ")
    refund_20d = input_float("Refund % for Cancellation 20+ Days Before Travel: ")
    silver_disc = input_float("Silver User Discount %: ")
    gold_disc = input_float("Gold User Discount %: ")
    platinum_disc = input_float("Platinum User Discount %: ")

    carrier = Carrier(next_carrier_id(), name, airfare, disc_30, disc_60, disc_90,
                       bulk_discount, refund_2d, refund_10d, refund_20d,
                       silver_disc, gold_disc, platinum_disc)
    carriers.append(carrier)
    print(f"\nCarrier Information Saved Successfully in the System. (Carrier ID: {carrier.carrier_id})")


def edit_carrier():
    print("\n--- Edit Carrier Details ---")
    carrier_id = input_int("Enter Carrier ID: ")
    carrier = find_carrier(carrier_id)
    if not carrier:
        print("Either the data is incorrect or no Carrier Information is available for the given Carrier ID.")
        return

    print(f"Current details for Carrier {carrier.carrier_id} - {carrier.carrier_name}")
    try:
        carrier.carrier_name = input_str(f"Carrier Name [{carrier.carrier_name}]: ") or carrier.carrier_name
        carrier.airfare_amount = _edit_float("Base Airfare Amount", carrier.airfare_amount)
        carrier.disc_30 = _edit_float("Discount % 30 Days Advance Booking", carrier.disc_30)
        carrier.disc_60 = _edit_float("Discount % 60 Days Advance Booking", carrier.disc_60)
        carrier.disc_90 = _edit_float("Discount % 90 Days Advance Booking", carrier.disc_90)
        carrier.bulk_discount = _edit_float("Bulk Booking Discount %", carrier.bulk_discount)
        carrier.refund_2d = _edit_float("Refund % within 2 Days Before Travel", carrier.refund_2d)
        carrier.refund_10d = _edit_float("Refund % 10 Days Before Travel", carrier.refund_10d)
        carrier.refund_20d = _edit_float("Refund % 20+ Days Before Travel", carrier.refund_20d)
        carrier.silver_disc = _edit_float("Silver User Discount %", carrier.silver_disc)
        carrier.gold_disc = _edit_float("Gold User Discount %", carrier.gold_disc)
        carrier.platinum_disc = _edit_float("Platinum User Discount %", carrier.platinum_disc)
        print("\nCarrier Information Saved Successfully in the System.")
    except Exception:
        print('Encountered issue while saving Carrier Information. "Please check the data and try again" message should be displayed to the user.')


def _edit_float(label, current):
    val = input(f"{label} [{current}] (press Enter to keep): ").strip()
    if val == "":
        return current
    return float(val)


def remove_carrier():
    print("\n--- Remove Carrier ---")
    carrier_id = input_int("Enter Carrier ID: ")
    carrier = find_carrier(carrier_id)
    if not carrier:
        print("Either the data is incorrect or no Carrier Information is available for the given Carrier ID.")
        return

    # Business rule: remove all flights (bookings tied to this carrier) mapped to it first
    removed_bookings = [b for b in bookings if b.carrier_id == carrier_id]
    for b in removed_bookings:
        bookings.remove(b)
    if removed_bookings:
        print("Removing All Flights Mapped to this Carrier before deleting Carrier from system.")

    carriers.remove(carrier)
    print(f"Carrier '{carrier.carrier_name}' (ID: {carrier_id}) successfully removed from system.")


def list_carriers():
    if not carriers:
        print("No carriers available in the system.")
        return
    print("\n--- Carrier List ---")
    for c in carriers:
        print(f"  ID {c.carrier_id}: {c.carrier_name} | Airfare: {c.airfare_amount}")


def admin_flight_cancellation():
    print("\n--- Flight Cancellation - Refund & Carrier Loss Calculation ---")
    carrier_id = input_int("Enter Flight/Carrier ID: ")
    carrier = find_carrier(carrier_id)
    if not carrier:
        print("Either the data is incorrect or no Carrier Information is available for the given Carrier ID.")
        return

    travel_dt = input_date("Enter Travel Date to cancel")
    today = date.today()
    days_to_travel = (travel_dt - today).days

    matching = [b for b in bookings
                if b.carrier_id == carrier_id and b.travel_date == travel_dt and not b.cancelled]

    if not matching:
        print("No active bookings found for the given Flight ID and Travel Date.")
        return

    extra_pct = 10 if days_to_travel <= 7 else 0
    total_refund = 0.0
    for b in matching:
        refund_amount = b.total_amount * (1 + extra_pct / 100.0)
        total_refund += refund_amount
        b.cancelled = True

    print(f"\nFlight cancelled: Carrier {carrier.carrier_name} (ID {carrier_id}) on {travel_dt.strftime('%d-%m-%Y')}")
    print(f"Bookings affected: {len(matching)}")
    if extra_pct:
        print("Cancelled within 7 days of travel date - 10% compensation added.")
    print(f"Total Refund Paid to Customers: {total_refund:.2f}")
    print(f"Total Loss to Carrier: {total_refund:.2f}")


def admin_menu():
    while True:
        print("\n==== Admin Menu ====")
        print("1. Add Carrier")
        print("2. Edit Carrier Details by CarrierID")
        print("3. Remove Carrier by ID")
        print("4. Flight Cancellation - Refund/Loss Calculation")
        print("5. View All Carriers")
        print("6. Exit")
        choice = input_str("Choose an option: ")

        if choice == "1":
            add_carrier()
        elif choice == "2":
            edit_carrier()
        elif choice == "3":
            remove_carrier()
        elif choice == "4":
            admin_flight_cancellation()
        elif choice == "5":
            list_carriers()
        elif choice == "6":
            print("Exiting AMS. Goodbye!")
            raise SystemExit
        else:
            print("Invalid choice. Please select a valid menu option.")


def register_customer():
    print("\n--- Customer Registration ---")
    username = input_str("UserName: ")
    password = input_str("Password: ")
    phone = input_str("Phone: ")
    email = input_str("EmailId: ")
    address1 = input_str("Address1: ")
    address2 = input_str("Address2: ")
    city = input_str("City: ")
    state = input_str("State: ")
    country = input_str("Country: ")
    zipcode = input_str("ZipCode: ")
    dob = input_date("DOB")

    user = User(next_user_id(), username, password, phone, email,
                address1, address2, city, state, country, zipcode, dob)
    users.append(user)
    print(f"\nRegistration successful! Your UserID is {user.user_id}. Please remember it for future sign-in.")
    return user


def edit_profile(user):
    print("\n--- Edit User Profile ---")
    print(f"UserID: {user.user_id} (non-editable)")
    print(f"Role: {user.role} (non-editable)")
    print(f"UserCategory: {user.user_category or '(not yet set)'} (non-editable)")

    user.username = input_str(f"UserName [{user.username}] (press Enter to keep): ") or user.username
    new_pw = input_str("Password (press Enter to keep current): ")
    if new_pw:
        user.password = new_pw
    user.phone = input_str(f"Phone [{user.phone}] (press Enter to keep): ") or user.phone
    user.email = input_str(f"EmailId [{user.email}] (press Enter to keep): ") or user.email
    user.address1 = input_str(f"Address1 [{user.address1}] (press Enter to keep): ") or user.address1
    user.address2 = input_str(f"Address2 [{user.address2}] (press Enter to keep): ") or user.address2
    user.city = input_str(f"City [{user.city}] (press Enter to keep): ") or user.city
    user.state = input_str(f"State [{user.state}] (press Enter to keep): ") or user.state
    user.country = input_str(f"Country [{user.country}] (press Enter to keep): ") or user.country
    user.zipcode = input_str(f"ZipCode [{user.zipcode}] (press Enter to keep): ") or user.zipcode

    keep_dob = input_str(f"DOB [{user.dob.strftime('%d-%m-%Y')}] - change? (y/N): ")
    if keep_dob.lower() == "y":
        user.dob = input_date("New DOB")

    print("\nProfile updated and saved successfully.")


SEAT_MULTIPLIER = {
    "economy": 1,
    "business": 2,
    "executive": 5,
}


def book_ticket(user):
    print("\n--- Book Ticket ---")
    list_carriers()
    carrier_id = input_int("Enter FlightID (Carrier ID): ")
    carrier = find_carrier(carrier_id)
    if not carrier:
        print("Either the data is incorrect or no Carrier Information is available for the given Flight ID.")
        return

    ticket_count = input_int("Ticket Count: ")
    seat_category = input_str("Seat Category (Economy/Business/Executive): ").strip().lower()
    if seat_category not in SEAT_MULTIPLIER:
        print("Invalid Seat Category.")
        return

    customer_category = input_str("Customer Category (Silver/Gold/Platinum/None): ").strip().lower()
    travel_dt = input_date("Travel Date")

    today = date.today()
    days_advance = (travel_dt - today).days

    base_fare = carrier.airfare_amount * SEAT_MULTIPLIER[seat_category] * ticket_count

    # Highest applicable advance-booking discount tier
    advance_discount = 0.0
    if days_advance >= 90:
        advance_discount = carrier.disc_90
    elif days_advance >= 60:
        advance_discount = carrier.disc_60
    elif days_advance >= 30:
        advance_discount = carrier.disc_30

    bulk_discount = carrier.bulk_discount if ticket_count >= 10 else 0.0

    category_discount = 0.0
    if customer_category == "silver":
        category_discount = carrier.silver_disc
    elif customer_category == "gold":
        category_discount = carrier.gold_disc
    elif customer_category == "platinum":
        category_discount = carrier.platinum_disc

    total_discount_pct = advance_discount + bulk_discount + category_discount
    total_amount = base_fare * (1 - total_discount_pct / 100.0)

    booking = Booking(next_booking_id(), user.user_id, carrier_id, ticket_count,
                       seat_category, customer_category, travel_dt, today, total_amount)
    bookings.append(booking)

    print(f"\nBooking confirmed! BookingID: {booking.booking_id}")
    print(f"Base Fare: {base_fare:.2f}")
    print(f"Total Discount Applied: {total_discount_pct}%")
    print(f"Total Amount Payable: {total_amount:.2f}")


def cancel_ticket(user):
    print("\n--- Cancel Ticket ---")
    booking_id = input_int("BookingID: ")
    booking = find_booking(booking_id)
    if not booking or booking.user_id != user.user_id:
        print("No booking found for the given BookingID.")
        return
    if booking.cancelled:
        print("This booking has already been cancelled.")
        return

    carrier = find_carrier(booking.carrier_id)
    today = date.today()
    days_before_travel = (booking.travel_date - today).days

    if days_before_travel >= 20:
        refund_pct = carrier.refund_20d if carrier else 95
    elif days_before_travel >= 10:
        refund_pct = carrier.refund_10d if carrier else 70
    else:
        refund_pct = carrier.refund_2d if carrier else 40

    refund_amount = booking.total_amount * (refund_pct / 100.0)
    booking.cancelled = True

    print(f"\nBooking {booking_id} cancelled.")
    print(f"Refund Percentage Applied: {refund_pct}%")
    print(f"Refund Amount: {refund_amount:.2f}")


def customer_action_menu(user):
    while True:
        print(f"\n==== Customer Menu (Logged in as {user.username}, ID {user.user_id}) ====")
        print("1. Edit My Profile")
        print("2. Book Ticket")
        print("3. Cancel Ticket")
        print("4. Exit to Sign-in")
        choice = input_str("Choose an option: ")

        if choice == "1":
            edit_profile(user)
        elif choice == "2":
            book_ticket(user)
        elif choice == "3":
            cancel_ticket(user)
        elif choice == "4":
            return
        else:
            print("Invalid choice. Please select a valid menu option.")


def customer_menu():
    while True:
        print("\n==== Customer Sign-in ====")
        print("1. Register (New Customer)")
        print("2. Sign-in (Existing Customer)")
        print("3. Back to Main Menu")
        choice = input_str("Choose an option: ")

        if choice == "1":
            user = register_customer()
            customer_action_menu(user)
        elif choice == "2":
            username = input_str("UserName: ")
            password = input_str("Password: ")
            matched = next((u for u in users if u.username == username and u.password == password), None)
            if matched:
                print(f"Welcome back, {matched.username}!")
                customer_action_menu(matched)
            else:
                print("Invalid UserName or Password.")
        elif choice == "3":
            return
        else:
            print("Invalid choice. Please select a valid menu option.")


# ============================================================
# TOP-LEVEL SIGN-IN (US001)
# ============================================================

def main():
    print("=" * 55)
    print(" Welcome to the Airline Management System (AMS)")
    print("=" * 55)
    while True:
        print("\n1. Admin Sign-in")
        print("2. Customer Sign-in")
        print("3. Exit")
        choice = input_str("Choose an option: ")

        if choice == "1":
            userid = input_str("Admin UserID: ")
            password = input_str("Admin Password: ")
            if userid == ADMIN_USERID and password == ADMIN_PASSWORD:
                print("Admin login successful.")
                admin_menu()
            else:
                print("Invalid Admin credentials.")
        elif choice == "2":
            customer_menu()
        elif choice == "3":
            print("Exiting AMS. Goodbye!")
            break
        else:
            print("Invalid choice. Please select a valid menu option.")


if __name__ == "__main__":
    try:main()
    except SystemExit:
        pass
    except KeyboardInterrupt:
        print("\nExiting AMS. Goodbye!")`
}