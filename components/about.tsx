"use client";

import React from "react";
import {motion} from "framer-motion";
import SectionHeading from "./section-heading";
import { useSectionInView } from "@/lib/hooks";

export default function About() {
    const {ref}=useSectionInView("About");

    return (
        <motion.section ref={ref} className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28" initial={{opacity:0,y:100}} animate={{opacity:1,y:0}} transition={{delay:0.175}} id="about">
            <SectionHeading>About Me</SectionHeading>
            <p className="mb-3">
                A Passionate Self-Taught Software Developer from India with a Bachelor of Technology degreee  in{" "}
                <span className="font-medium">Computer Science and Engineering</span> from
                R.V.R & J.C. I am skilled in {" "}
                <span className="font-medium">
                    full-stack web development and problem-solving.
                </span>
                <span className="italic">My favorite part of programming </span> is the problem-solving aspect. I <span className="underline">love</span> the feeling of finally figuring out a solution to a problem. My core-stack is{" "}
                <span className="font-medium">
                    C++,JavaScript,React,Next.js,Node.js and MongoDB.</span> 
                    I am also familiar with Recoil, postgreSQL, TypeScript and Prisma. 
      Currently exploring <span className="font-medium">Web3</span> technologies.
      I am always looking to learn new technologies and enhance my skills in software development.
            </p>
            <p>
                <span className="italic">
                    When I&apos;m not coding
                </span>,I enjoy watching movies,playing cricket,playing video-games and go to the beach. I also enjoy{" "} <span className="font-medium">trading & investment.</span> I currently trade in <span className="font-medium">
                    Futures & Options
                </span> and I am heavily invested in{" "} <span className="font-medium">Cryptocurrencies</span>. I also play the guitar.
            </p>
        </motion.section>
    );
}