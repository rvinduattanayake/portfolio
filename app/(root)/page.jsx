// Copyright (C) 2025 Alvalen Bilyunazra
// This file is part of Alvalens-porto-2-nextJs.
// Licensed under the GNU GPL v3.0. See LICENSE for details.

"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Link from "next/link";

// components
import Button from "@/components/Button";
import Me from "@/public/image/alvalen-front.jpeg";
import MeAbout from "@/public/image/me2.jpeg";
import Setup from "@/public/image/setup.jpeg";
import ProjectsClip from "@/components/ProjectsClip";
import Hr from "@/components/Hr";
// icons
import Icon3DModel from "@/components/Icon3DModel";
import useIsDark from "@/components/useIsDark";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faDiscord } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import ScrollArrow from "@/components/ScrollArrow";

const contactLinks = [
	{
		icon: faEnvelope,
		name: "Email",
		label: "Send email",
		href: "mailto:rvinduattanayake@gmail.com?subject=Hello&body=Hello Ravindu,",
		external: false,
		// Icon colour on the dark circle (light theme) / light circle (dark theme)
		color: { light: "#f87171", dark: "#dc2626" },
		glow: "rgba(239,68,68,0.55)",
	},
	{
		icon: faGithub,
		name: "GitHub",
		label: "GitHub profile",
		href: "https://github.com/rvinduattanayake",
		external: true,
		// Icon colour on the dark circle (light theme) / light circle (dark theme)
		color: { light: "#f3f4f6", dark: "#1f2937" },
		glow: "rgba(156,163,175,0.6)",
	},
	{
		icon: faLinkedin,
		name: "LinkedIn",
		label: "LinkedIn profile",
		href: "https://www.linkedin.com/in/ravindu02",
		external: true,
		// Icon colour on the dark circle (light theme) / light circle (dark theme)
		color: { light: "#3b9cff", dark: "#0a66c2" },
		glow: "rgba(37,99,235,0.55)",
	},
	{
		icon: faDiscord,
		name: "Discord",
		label: "Discord profile",
		href: "https://discord.com/users/1536077830612590632",
		external: true,
		// Icon colour on the dark circle (light theme) / light circle (dark theme)
		color: { light: "#8891ff", dark: "#5865f2" },
		glow: "rgba(99,102,241,0.55)",
	},
];

function ContactIcon3D({ link, reduceMotion, phase, isDark }) {
	return (
		<motion.a
			href={link.href}
			{...(link.external && {
				target: "_blank",
				rel: "noopener noreferrer",
			})}
			aria-label={link.label}
			initial="rest"
			animate="rest"
			whileHover="hover"
			whileFocus="hover"
			whileTap={{ scale: 0.9 }}
			className="relative flex justify-center items-center bg-gray-700 w-14 h-14 rounded-full outline-none"
			style={{ perspective: 500 }}>
			{/* Glowing 3D disc (neutral, so the coloured icon stands out) on hover */}
			<motion.span
				aria-hidden="true"
				variants={{
					rest: { opacity: 0, scale: 0.6, rotateX: 0 },
					hover: {
						opacity: 1,
						scale: 1,
						rotateX: reduceMotion ? 0 : 20,
					},
				}}
				transition={{ duration: 0.25 }}
				className="absolute inset-0 rounded-full bg-gray-900"
				style={{
					boxShadow: `0 5px 0 rgba(0,0,0,0.35), 0 10px 22px ${link.glow}`,
				}}
			/>

			{/* Solid 3D model of the icon, same style as the sidebar */}
			<motion.span
				variants={{ rest: { scale: 1 }, hover: { scale: 1.15 } }}
				transition={{ type: "spring", stiffness: 260, damping: 18 }}
				className="relative z-10 flex"
				style={{ filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.5))" }}>
				<Icon3DModel
					icon={link.icon}
					color={link.color[isDark ? "dark" : "light"]}
					rimColor="#ffffff"
					metalness={0.1}
					roughness={0.4}
					emissive={0.25}
					size={44}
					phase={phase}
					reduceMotion={reduceMotion}
					minWidth={0}
				/>
			</motion.span>

			{/* Name tooltip */}
			<motion.span
				role="tooltip"
				variants={{
					rest: { opacity: 0, y: 8, scale: 0.9 },
					hover: { opacity: 1, y: 0, scale: 1 },
				}}
				transition={{ duration: 0.2, ease: "easeOut" }}
				className="pointer-events-none absolute bottom-full mb-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-gray-800 px-3 py-1.5 text-sm font-medium text-gray-50 shadow-lg ring-1 ring-white/10">
				<span className="absolute left-1/2 -bottom-1 h-2 w-2 -translate-x-1/2 rotate-45 bg-gray-800" />
				{link.name}
			</motion.span>
		</motion.a>
	);
}

function ScrollIndicator() {
	const [dismissed, setDismissed] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			if (window.scrollY > window.innerHeight / 2) setDismissed(true);
		};
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
		<AnimatePresence>
			{!dismissed && (
				<motion.div
					className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1, transition: { duration: 0.6, delay: 1.2 } }}
					exit={{ opacity: 0, transition: { duration: 0.4 } }}>
					<ScrollArrow />
				</motion.div>
			)}
		</AnimatePresence>
	);
}

const MyPage = () => {
	const reduceMotion = useReducedMotion();
	const isDark = useIsDark();
	return (
		<>
			<section id="home" className="section">
				<div className="mx-auto w-[82%] max-w-screen-2xl grid grid-cols-1 md:grid-cols-3 gap-4 p-10 overflow-hidden">
					<motion.div
						className="col-span-2 flex flex-col justify-center items-center md:items-start text-center md:text-start"
						initial={{ x: -100, opacity: 0 }}
						whileInView={{ x: 0, opacity: 1 }}
						transition={{
							type: "spring",
						}}>
						<div className="block md:hidden col-span-1 mx-auto my-10">
							<div className="bg-slate-500 rounded-full h-60 w-60 grayscale hover:grayscale-0 transition-all ease duration-300">
								<Image
									src={Me}
									width={500}
									height={500}
									className="rounded-full w-full h-full object-cover "
									alt="Ravindu"
									placeholder="blur"
								/>
							</div>
						</div>
						<motion.h3
							className="uppercase text-xl mb-3 font-normal text tracking-[.5rem] text-gray-500"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.2,
								type: "spring",
							}}>
							Ravindu Attanayake
						</motion.h3>
						<motion.h1
							className="text-black text-4xl md:text-6xl lg:text-6xl 2xl:text-8xl font-bold my-2 md:my-5"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.3,
								type: "spring",
							}}>
							Computer Science Undergraduate
						</motion.h1>
						<motion.p
							className="title text-md 2xl:text-xl mt-4 tracking-wider text-gray-500 leading-[1.7rem]"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.4,
								type: "spring",
							}}>
							Hi! I&rsquo;m Ravindu, a Computer Science undergraduate
							with a strong interest in full-stack web development and
							building reliable, scalable systems.
						</motion.p>
						<motion.div
							className="buttons flex flex-row justify-center items-center space-x-4 mt-10"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.5,
								type: "spring",
							}}>
							<Button variation="primary">
								<Link
									href={"/docs/cv.pdf"}
									target="_blank"
									rel="noopener noreferrer"
									download>
									Download CV
								</Link>
							</Button>
							<Button variation="secondary">
								<a href="#contact">Contact Me</a>
							</Button>
						</motion.div>
					</motion.div>
					<motion.div
						className="hidden md:flex col-span-1 mx-auto justify-center items-center "
						initial={{ x: 100, opacity: 0 }}
						whileInView={{ x: 0, opacity: 1 }}
						transition={{
							delay: 0.7,
							type: "spring",
						}}>
						<div className="rounded-full h-auto w-auto max-w-[26vw] lg:px-12 grayscale hover:grayscale-0 transition-all ease duration-300">
							<Image
								src={Me}
								width={400}
								height={550}
								placeholder="blur"
								alt="Ravindu"
								className="rounded-full w-full h-full object-cover"
							/>
						</div>
					</motion.div>
				</div>
			</section>
			<section id="about" className="section">
				<div className="relative md:h-screen w-screen gap-4 flex justify-center items-center flex-col overflow-hidden">
					<div className="z-0 mb-48 md:mb-0  md:absolute md:top-1/2  md:right-[10%] md:-translate-y-1/2">
						<motion.div
							className="relative bg-slate-300 rounded-sm h-[400px] md:h-[60vh] w-[80vw] md:w-[30vw] grayscale hover:grayscale-0"
							initial={{
								x: 300,
								opacity: 0,
								z: -100,
							}}
							whileInView={{
								x: 0,
								opacity: 1,
								z: 0,
							}}
							transition={{
								delay: 0.5,
								type: "spring",
								stiffness: 100,
								damping: 20,
							}}>
							<Image
								src={MeAbout}
								fill
								sizes="(max-width: 768px) 80vw, 30vw"
								className="object-cover"
								alt="Ravindu"
								placeholder="blur"
							/>
						</motion.div>
					</div>
					<div className="z-10 w-full absolute md:w-auto  md:left-[10%] top-[60%] md:top-1/3 col-span-2 flex flex-col justify-center items-start md:items-start text-start px-10 py-5">
						<motion.h1
							className="bg-white lg:bg-transparent bg-opacity-50 px-3 md-px-0 text-black text-5xl md:text-8xl font-bold"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.1,
								type: "spring",
							}}>
							About Me
						</motion.h1>
						<Hr />
						<motion.p
							className="title  text-xl mt-4 tracking-wider text-gray-500 leading-[1.7rem] mb-5"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.2,
								type: "spring",
							}}>
							A brief introduction to my journey
							<br />
							as a Computer Science undergraduate.
						</motion.p>
						<motion.div
							initial={{ y: 40, opacity: 0 }}
							whileInView={{ y: 0, opacity: 1 }}
							transition={{
								delay: 0.3,
								type: "spring",
							}}>
							<Button variation="primary">
								<Link href="/about">Learn More</Link>
							</Button>
						</motion.div>
					</div>
				</div>
			</section>
			<section id="projects" className="section">
				<div className="relative md:h-screen w-screen gap-4 p-10 flex justify-center items-center flex-col overflow-hidden">
					<div className="z-0 mb-48 md:mb-0  md:absolute md:top-1/2  md:right-[10%] md:-translate-y-1/2">
						<motion.div
							className="relative bg-slate-300 rounded-sm h-[400px] md:h-[60vh] w-[80vw] md:w-[30vw]"
							initial={{
								x: 300,
								opacity: 0,
								z: -100,
							}}
							whileInView={{
								x: 0,
								opacity: 1,
								z: 0,
							}}
							transition={{
								delay: 0.5,
								type: "spring",
								stiffness: 100,
								damping: 20,
							}}>
							<ProjectsClip />
						</motion.div>
					</div>
					<div className="z-10 w-full absolute md:w-auto  md:left-[10%] top-[60%] md:top-1/3 col-span-2 flex flex-col justify-center items-start md:items-start text-start px-10 py-5">
						<motion.h1
							className="bg-white lg:bg-transparent bg-opacity-50 px-3 md-px-0 text-black text-5xl md:text-8xl font-bold"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.1,
								type: "spring",
							}}>
							My Projects
						</motion.h1>
						<Hr />
						<motion.p
							className="title  text-xl mt-4 tracking-wider text-gray-500 leading-[1.7rem] mb-5"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.2,
								type: "spring",
							}}>
							Selected works that I&apos;ve built over the years.
							<span className="bg-transparent md:bg-gray-100 bg-opacity-50 xl:bg-transparent">
								{" "}
								and currently working on.
							</span>
						</motion.p>
						<motion.div
							initial={{ y: 40, opacity: 0 }}
							whileInView={{ y: 0, opacity: 1 }}
							transition={{
								delay: 0.3,
								type: "spring",
							}}>
							<Button variation="primary">
								<Link href="/projects">Learn More</Link>
							</Button>
						</motion.div>
					</div>
				</div>
			</section>
			<section id="contact" className="section">
				<div className="relative md:h-screen w-screen  gap-4 p-10 flex justify-center items-center flex-col overflow-hidden">
					<div className="z-0 mb-48 md:mb-0  md:absolute md:top-1/2  md:right-[10%] md:-translate-y-1/2">
						<motion.div
							className="relative bg-slate-300 rounded-sm h-[400px] md:h-[60vh] w-[80vw] md:w-[30vw] grayscale hover:grayscale-0"
							initial={{
								x: 300,
								opacity: 0,
								z: -100,
							}}
							whileInView={{
								x: 0,
								opacity: 1,
								z: 0,
							}}
							transition={{
								delay: 0.5,
								type: "spring",
								stiffness: 100,
								damping: 20,
							}}>
							<Image
								src={Setup}
								fill
								sizes="(max-width: 768px) 80vw, 30vw"
								className="object-cover"
								alt="Ravindu Setup"
								placeholder="blur"
							/>
						</motion.div>
					</div>
					<div className="z-10 w-full absolute md:w-auto  md:left-[10%] top-[60%] md:top-1/3 col-span-2 flex flex-col justify-center items-start md:items-start text-start px-10 overflow-hidden">
						<motion.h1
							className="bg-white lg:bg-transparent bg-opacity-50 px-3 md-px-0 text-black text-5xl md:text-8xl font-bold mb-3"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.1,
								type: "spring",
							}}>
							Get In Touch
						</motion.h1>
						<Hr />
						<motion.p
							className="title text-xl mt-4 tracking-wider text-gray-500 leading-[1.7rem] md:mb-5"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.2,
								type: "spring",
							}}>
							Feel free to contact me if you have any{" "}
							<span className="bg-transparent md:bg-gray-100 bg-opacity-50 xl:bg-transparent">
								questions or just want to say hi.
							</span>
						</motion.p>
						<motion.p
							className="title text-xl mt-4 tracking-wider text-gray-500 leading-[1.7rem] mb-5"
							initial={{ x: -100, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.3,
								type: "spring",
							}}>
							<a href="mailto:rvinduattanayake@gmail.com?subject=Hello&body=Hello Ravindu,">
								rvinduattanayake@gmail.com
							</a>
						</motion.p>
						{/* icons */}
						<div className="flex justify-center items-center space-x-4">
							{contactLinks.map((link, index) => (
								<motion.div
									key={link.name}
									initial={{ y: 40, opacity: 0 }}
									whileInView={{ y: 0, opacity: 1 }}
									transition={{
										y: { delay: 0.1 * (index + 1) },
										opacity: { delay: 0.1 * (index + 2) },
									}}>
									<ContactIcon3D
										link={link}
										reduceMotion={reduceMotion}
										phase={index * 0.8}
										isDark={isDark}
									/>
								</motion.div>
							))}
						</div>
					</div>
				</div>
			</section>
			<ScrollIndicator />
		</>
	);
};

export default MyPage;
