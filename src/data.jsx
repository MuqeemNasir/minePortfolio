import { FaEnvelope, FaGithub, FaGoogle, FaLinkedin, FaPalette, FaShieldAlt } from "react-icons/fa";
import { SiAxios, SiBootstrap, SiChartdotjs, SiCss3, SiExpress, SiGit, SiGithub, SiHtml5, SiJavascript, SiJsonwebtokens, SiLucide, SiMongodb, SiMongoose, SiNodedotjs, SiPostman, SiReact, SiReactrouter, SiRedux, SiSocketdotio, SiVercel, SiVite, SiVscodium  } from "react-icons/si";

import meetupImg from './assets/images/meetup.png'
import artifyImg from './assets/images/artify.png'
import anvayaImg from './assets/images/anvaya.png'
import workasanaImg from './assets/images/workasana.png'
import studentImg from './assets/images/student.png'
import jobPortalImg from './assets/images/jobPortal.png'
import chatAppImg from './assets/images/chatApp.png'
import { GiBearFace } from "react-icons/gi";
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
        tech: [
            {name: "React", icon: <SiReact />}, {name: "React Router", icon: <SiReactrouter />}, {name: "Node.js", icon: <SiNodedotjs />}, {name: "Express", icon: <SiExpress />}, {name: "MongoDB", icon: <SiMongodb />}, {name: "Mongoose", icon: <SiMongoose />}, {name: "Bootstrap", icon: <SiBootstrap />},
         ],
        images: meetupImg,
        demo: "https://meet-up-app-ui.vercel.app/",
        github: "https://github.com/MuqeemNasir/MeetUP_App",
    },
    {
        id: 2,
        title: "Artify - Painting Store",
        desc: "A responsive e-commerce platform featuring curated art discovery, dynamic pricing logic, and a friction-free checkout flow for painting enthusiasts.",
        tech: [
            {name: "React", icon: <SiReact />}, {name: "React Router", icon: <SiReactrouter />}, {name: "Node.js", icon: <SiNodedotjs />}, {name: "Express", icon: <SiExpress />}, {name: "MongoDB", icon: <SiMongodb />}, {name: "Mongoose", icon: <SiMongoose />}, {name: "Axios", icon: <SiAxios />}, {name: "Bootstrap", icon: <SiBootstrap />},
         ],
        images: artifyImg,
        demo: "https://arify-frontend.vercel.app/",
        github: "https://github.com/MuqeemNasir/Major-Project-1",
    },
    {
        id: 3,
        title: "Anvaya CRM",
        desc: "A comprehensive CRM dashboard designed to visualize the sales lifecycle through collaborative interaction logs and detailed analytics that bring team clarity to every deal.",
        tech: [
            {name: "React", icon: <SiReact />}, {name: "React Router", icon: <SiReactrouter />}, {name: "Node.js", icon: <SiNodedotjs />}, {name: "Express", icon: <SiExpress />}, {name: "MongoDB", icon: <SiMongodb />}, {name: "Mongoose", icon: <SiMongoose />}, {name: "Lucide", icon: <SiLucide />}, {name: "Chart.js", icon: <SiChartdotjs />}, {name: "Axios", icon: <SiAxios />}, {name: "Bootstrap", icon: <SiBootstrap />},
         ],
        images: anvayaImg,
        demo: "https://anvaya-crm-client.vercel.app/",
        github: "https://github.com/MuqeemNasir/Anvaya-CRM-APP",
    },
    {
        id: 4,
        title: "Workasana",
        desc: "A collaborative task and project management tool designed to boost team productivity with dynamic completion tracking, visual analytics, and deadline management.",
        tech: [
            {name: "React", icon: <SiReact />}, {name: "React Router", icon: <SiReactrouter />}, {name: "Zustand", icon: <GiBearFace />}, {name: "Node.js", icon: <SiNodedotjs />}, {name: "Express", icon: <SiExpress />}, {name: "MongoDB", icon: <SiMongodb />}, {name: "Mongoose", icon: <SiMongoose />}, {name: "JWT Auth", icon: <SiJsonwebtokens />}, {name: "Zod (Validation)", icon: <FaShieldAlt />}, {name: "Picocolors", icon: <FaPalette />}, {name: "Chart.js", icon: <SiChartdotjs />}, {name: "Axios", icon: <SiAxios />}, {name: "Bootstrap", icon: <SiBootstrap />}, {name: "Custom CSS", icon: <SiCss3 />},
         ],
        images: workasanaImg,
        demo: "https://workasana-livid.vercel.app/",
        github: "https://github.com/MuqeemNasir/Workasana",
    },
    {
        id: 4,
        title: "myJobPortal",
        desc: "A dedicated job board platform connecting job seekers with employers, featuring tailored search filters and streamlined application tracking.",
        tech: [
            {name: "React", icon: <SiReact />}, {name: "Node.js", icon: <SiNodedotjs />}, {name: "Express", icon: <SiExpress />}, {name: "MongoDB", icon: <SiMongodb />}, {name: "Mongoose", icon: <SiMongoose />}, {name: "JWT Auth", icon: <SiJsonwebtokens />},  {name: "Bootstrap", icon: <SiBootstrap />}, {name: "Custom CSS", icon: <SiCss3 />},
         ],
        images: jobPortalImg,
        demo: "https://intern-house-my-job-portal.vercel.app/",
        github: "https://github.com/MuqeemNasir/Intern-House---My-Job-Portal",
    },
    {
        id: 5,
        title: "ChatApp",
        desc: "A real-time messaging application enabling seamless communication through private chatting, user discovery, and instant message delivery using WebSockets",
        tech: [
            {name: "React", icon: <SiReact />}, {name: "Socket.io", icon: <SiSocketdotio />}, {name: "Node.js", icon: <SiNodedotjs />}, {name: "Express", icon: <SiExpress />}, {name: "MongoDB", icon: <SiMongodb />}, {name: "Mongoose", icon: <SiMongoose />}, {name: "Bootstrap", icon: <SiBootstrap />}, {name: "Custom CSS", icon: <SiCss3 />},
         ],
        images: chatAppImg,
        demo: "https://connect-chatapp-frontend.onrender.com/",
        github: "https://github.com/MuqeemNasir/Connect-ChatApp",
    },
    {
        id: 7,
        title: "Student Management System",
        desc: "A centralized dashboard for schools to seamlessly manage student records, class assignments, faculty data, attendance, and grading.",
        tech: [
            {name: "React", icon: <SiReact />}, {name: "Redux Toolkit", icon: <SiRedux />}, {name: "Node.js", icon: <SiNodedotjs />}, {name: "Express", icon: <SiExpress />}, {name: "MongoDB", icon: <SiMongodb />}, {name: "Mongoose", icon: <SiMongoose />}, {name: "Bootstrap", icon: <SiBootstrap />},
         ],
        images: studentImg,
        demo: "https://student-management-system-ten-lake-45.vercel.app/",
        github: "https://github.com/MuqeemNasir/Student-Management-System",
    },
]

export const skillsData = [
    {name: "JavaScript", icon: <SiJavascript /> },
    {name: "HTML", icon: <SiHtml5 /> },
    {name: "CSS", icon: <SiCss3 /> },
    {name: "Bootstrap", icon: <SiBootstrap /> },
    {name: "React", icon: <SiReact /> },
    {name: "Redux", icon: <SiRedux /> },
    {name: "Zustand", icon: <GiBearFace /> },
    {name: "Node.js", icon: <SiNodedotjs /> },
    {name: "Express", icon: <SiExpress /> },
    {name: "Socket.io", icon: <SiSocketdotio /> },
    {name: "JWT Auth", icon: <SiJsonwebtokens /> },
    {name: "0Auth", icon: <FaShieldAlt /> },
    {name: "Google Auth", icon: <FaGoogle /> },
    {name: "Github Auth", icon: <FaGithub /> },
    {name: "Zod Validation", icon: <FaShieldAlt /> },
    {name: "Axios", icon: <SiAxios /> },
    {name: "Vite", icon: <SiVite /> },
    {name: "MongoDB", icon: <SiMongodb /> },
    {name: "Git", icon: <SiGit /> },
    {name: "GitHub", icon: <SiGithub /> },
    {name: "Postman", icon: <SiPostman /> },
    {name: "VS Code", icon: <SiVscodium /> },
    {name: "Vercel", icon: <SiVercel /> },
]