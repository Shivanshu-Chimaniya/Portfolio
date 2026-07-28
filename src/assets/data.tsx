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
