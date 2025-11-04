import React from "react";
import {CgWorkAlt} from "react-icons/cg";
import {LuGraduationCap,LuSchool} from "react-icons/lu";
import corpcommentImg from "@/public/corpcomment.png";
import rmtdevImg from "@/public/rmtdev.png";
import wordanalyticsImg from "@/public/wordanalytics.png";
import exploraStaysSS from "@/public/explora-stays-ss.png";

export const links = [
    {
        name: "Home",
        hash: "#home",
    },
    {
        name:"About",
        hash:"#about"
    },
    {
        name:"Projects",
        hash:"#projects"
    },
    {
        name:"Skills",
        hash:"#skills"
    },
    {
        name:"Experience",
        hash:"#experience"
    },
    {
        name:"Contact",
        hash:"#contact",
    },

] as const;

export const experiencesData=[
    {
        title:"Atlassian",
        location:"Bangalore,Karnataka,India",
        description:"",
        icon:React.createElement(CgWorkAlt),
        date:"May 2022 - Jul 2022",
    },
   {
       title:"Uber",
        location:"Bangalore,Karnataka,India",
        description:"",
        icon:React.createElement(CgWorkAlt),
        date:"May 2021 - Jul 2021",
    },
    {
       title:"B.N.Y Mellon Technologies Pvt Ltd",
        location:"Bangalore,Karnataka,India",
        description:"Pune,Maharashtra,India",
        icon:React.createElement(CgWorkAlt),
        date:"Jan 2021 - Jun 2021",
    },
    {
       title:"Licious",
        location:"",
        description:"",
        icon:React.createElement(CgWorkAlt),
        date:"",
    },
    {
       title:"Bachelor of Technology, R.V.R & J.C College Of Engineering",
        location:"Guntur,AndhraPradesh,India",
        description:"I hold Bachelor's degree in Computer Science and Engineering from R.V.R & J.C with CGPA:8.75. I learned C,C++,Java,Data Structures,Algorithms,DBMS,SQL,OS,Computer Networks,Web Development,Software Engineering, etc.",
        icon:React.createElement(LuGraduationCap),
        date:"2018-2022",
    },
    {
       title:"Sri Chaitanya School",
        location:"Rajahmundry,AndhraPradesh,India",
        description:"I completed my matriculation from Sri Chaitanya School with 9.7 CGPA and my senior secondary with 98% where I studied Mathematics,Physics and Chemistry",
        icon:React.createElement(LuSchool),
        date:"2016-2018",
    },
] as const;

export const projectsData=[
    {
    title: "Explora Stays",
    description:
      "A full-stack NextJS app for booking homestays. It allows users to search for stays, view details & reserve them. You can also list your homestay to explorafy it.",
    tags: ["NextJS", "TailwindCSS", "Prisma", "MongoDB", "Server Actions"],
    imageUrl: exploraStaysSS,
    linkToProject: "https://explora-stays.vercel.app/",
  },
  {
    title: "Blogging Web App",
    description:
      "The Medium.com Clone, with React and Cloudflare Workers, enables secure sign-in, content creation, and discovery of articles.",
    tags: ["ReactJS", "JWT", "Typescript", "PostgreSQL", "Serverless"],
    imageUrl: corpcommentImg,
    linkToProject: "https://medium-clone-five-dusky.vercel.app/",
  },
  {
    title: "ChatKaro.com",
    description:
      "A public web app for quick chat on text. It allows you to send messages in real time and also share images.",
    tags: [
      "React",
      "Tailwind CSS",
      "Firebase",
      "React-Router-Dom",
      "Context API",
    ],
    imageUrl: wordanalyticsImg,
    linkToProject: "https://chat-app-react-firebase-rosy.vercel.app/",
  },
  {
    title: "Personal Portfolio",
    description:
      "A smooth and responsive personal portfolio website built using Next.js and Tailwind CSS. It also uses Framer Motion.",
    tags: [
      "NextJS",
      "Tailwind CSS",
      "Framer Motion",
      "Context API",
      "TypeScript",
    ],
    imageUrl: rmtdevImg,
    linkToProject: "https://portfolio-website-steel-two.vercel.app/",
  },
] as const;

export const skillsData=[
    "C/C++",
    "Next.js",
    "TypeScript",
    "React.js",
    "JavaScript",
    "Playwright",
    "Python",
    "GraphQL",
    "Fast API",
    "RESTful APIs",
    "CI/CD",
    "Docker",
    "Kubernetes",
    "Kafka",
    "TurboREPO",
    "Prometheus",
    "Grafana",
    "OpenAPI Specification",
    "Database Optimization",
    "Data Structures",
    "Algorithms",
    "MongoDB",
    "Zod",
    "JWT",
    "SQL",
    "Cloudflare Workers",
    "HTML",
    "CSS",
    "Prisma",
    "PostgreSQL",
    "Node.js",
    "Git",
    "Tailwind CSS",
    "NoSQL",
    "Recoil",
    "Serverless Backends",
    "ExpressJS",
    "REST APIs",
    "Framer Motion",
    "Selenium",
] as const;