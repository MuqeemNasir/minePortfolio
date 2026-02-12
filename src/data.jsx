import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { SiAxios, SiBootstrap, SiChartdotjs, SiCss3, SiExpress, SiGit, SiGithub, SiHtml5, SiJavascript, SiLucide, SiMongodb, SiMongoose, SiNodedotjs, SiPostman, SiReact, SiVercel, SiVscodium  } from "react-icons/si";

import meetupImg from './assets/images/meetup.png'
import artifyImg from './assets/images/artify.png'
import anvayaImg from './assets/images/anvaya.png'
// import resumePdf from 'resume.pdf'


export const myData = {
    name: "Mohd Muqeem Nasir",
    title: "Full Stack Web Developer",
    description: "Enthusiastic Full-Stack Developer specializing in the MERN stack. Passionate about building scalable web applications with clean architecture and intuitive user interfaces.",
    socials: [
        {icon: <FaGithub />, link: "https://github.com/MuqeemNasir"},
        {icon: <FaLinkedin />, link: "https://linkedin.com/in/mohd-muqeem-nasir-9bb41a90"},
        {icon: <FaEnvelope />, link: "mailto:mac786m@gmail.com"},
    ],
    resumeLink: "/resume.pdf",
}

export const projectsData = [
    {
        id: 1,
        title: "MeetUP",
        desc: "A social discovery hub for finding local and online meetups, featuring real-time search, category filtering, and detailed event profiles to help people connect and explore their interests easily.",
        tech: [<SiReact />, <SiBootstrap />, <SiNodedotjs />, <SiExpress />, <SiMongodb />, <SiMongoose />],
        images: meetupImg,
        demo: "https://meet-up-app-ui.vercel.app/",
        github: "https://github.com/MuqeemNasir/MeetUP_App",
    },
    {
        id: 2,
        title: "Artify - Painting Store",
        desc: "A responsive e-commerce platform featuring curated art discovery, dynamic pricing logic, and a friction-free checkout flow for painting enthusiasts.",
        tech: [<SiReact />, <SiBootstrap />, <SiNodedotjs />, <SiExpress />, <SiMongodb />, <SiMongoose />, <SiAxios /> ],
        images: artifyImg,
        demo: "https://arify-frontend.vercel.app/",
        github: "https://github.com/MuqeemNasir/Major-Project-1",
    },
    {
        id: 3,
        title: "Anvaya CRM",
        desc: "A comprehensive CRM dashboard designed to visualize the sales lifecycle through collaborative interaction logs and detailed analytics that bring team clarity to every deal.",
        tech: [<SiReact />, <SiBootstrap />, <SiNodedotjs />, <SiExpress />, <SiMongodb />, <SiMongoose />, <SiLucide />, <SiChartdotjs />, <SiAxios /> ],
        images: anvayaImg,
        demo: "https://anvaya-crm-client.vercel.app/",
        github: "https://github.com/MuqeemNasir/Anvaya-CRM-APP",
    }
]

export const skillsData = [
    {name: "JavaScript", icon: <SiJavascript /> },
    {name: "HTML", icon: <SiHtml5 /> },
    {name: "CSS", icon: <SiCss3 /> },
    {name: "Bootstrap", icon: <SiBootstrap /> },
    {name: "React", icon: <SiReact /> },
    {name: "Node.js", icon: <SiNodedotjs /> },
    {name: "Express", icon: <SiExpress /> },
    {name: "Axios", icon: <SiAxios /> },
    {name: "MongoDB", icon: <SiMongodb /> },
    {name: "Git", icon: <SiGit /> },
    {name: "GitHub", icon: <SiGithub /> },
    // {name: "SQL", icon: <SiSQL /> },
    {name: "Postman", icon: <SiPostman /> },
    {name: "VS Code", icon: <SiVscodium /> },
    {name: "Vercel", icon: <SiVercel /> },
]