"use client";
import { useEffect, useState } from "react";
import useIsDark from "@/components/useIsDark";
import {
	faHome,
	faUser,
	faFolderOpen,
	faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import { motion, useReducedMotion } from "framer-motion";
import Icon3DModel from "@/components/Icon3DModel";

const navItems = [
	{
		icon: faHome,
		name: "Home",
		label: "Go to Home section",
		anchor: "home",
		glow: "rgba(59,130,246,0.55)",
	},
	{
		icon: faUser,
		name: "About Me",
		label: "Go to About section",
		anchor: "about",
		glow: "rgba(20,184,166,0.55)",
	},
	{
		icon: faFolderOpen,
		name: "My Projects",
		label: "Go to Projects section",
		anchor: "projects",
		glow: "rgba(249,115,22,0.55)",
	},
	{
		icon: faEnvelope,
		name: "Get in Touch",
		label: "Go to Contact section",
		anchor: "contact",
		glow: "rgba(168,85,247,0.55)",
	},
];

// Deep, dark colours that sit with the site's monochrome look.
const ICON_COLORS = ["#1e3a8a", "#065f46", "#92400e", "#581c87"];

// Dark icons need a faint light outline on the dark grey background (light theme);
// on the light grey background (dark theme) a soft shadow is enough.
export const ICON_GLOW = {
	light: "drop-shadow(0 0 1.5px rgba(255,255,255,0.9)) drop-shadow(0 0 5px rgba(255,255,255,0.35))",
	dark: "drop-shadow(0 2px 3px rgba(0,0,0,0.35))",
};

const Sidebar = () => {
	const [activeIndex, setActiveIndex] = useState(0);
	const reduceMotion = useReducedMotion();
	const glow = ICON_GLOW[useIsDark() ? "dark" : "light"];

	useEffect(() => {
		const sections = navItems
			.map((item) => document.getElementById(item.anchor))
			.filter(Boolean);

		const observer = new IntersectionObserver(
			(entries) => {
				const mostVisible = entries
					.filter((entry) => entry.isIntersecting)
					.sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
				if (mostVisible) {
					const index = sections.indexOf(mostVisible.target);
					if (index !== -1) setActiveIndex(index);
				}
			},
			{ threshold: 0.5 }
		);

		sections.forEach((section) => observer.observe(section));
		return () => observer.disconnect();
	}, []);

	const moveTo = (anchor) => {
		document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" });
	};

	return (
		<div className="hidden md:flex fixed z-40 bg-gray-700 h-[50vh] w-14 flex-col justify-between items-center p-4 left-0 top-1/4 rounded-e-3xl">
			<ul
				id="sidebar"
				className="flex flex-col justify-evenly items-center h-full text-gray-50">
				{navItems.map((item, index) => {
					const active = activeIndex === index;
					return (
						<li key={item.anchor} data-menuanchor={item.anchor}>
							<motion.button
								aria-label={item.label}
								onClick={() => moveTo(item.anchor)}
								initial="rest"
								animate="rest"
								whileHover="hover"
								whileFocus="hover"
								whileTap={{ scale: 0.9 }}
								className="group relative flex items-center justify-center w-10 h-10 outline-none"
								style={{ perspective: 400 }}>
								{active && (
									<motion.div
										layoutId="sidebar-active"
										className="absolute inset-0 bg-gray-500 rounded-xl"
										transition={{
											type: "spring",
											stiffness: 350,
											damping: 30,
										}}
									/>
								)}

								{/* White 3D tile on hover, so the dark icon stands out */}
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
									className="theme-fixed absolute inset-0 rounded-xl bg-white"
									style={{
										boxShadow: `0 4px 0 rgba(0,0,0,0.35), 0 8px 18px ${item.glow}`,
									}}
								/>

								{/* Solid 3D model of the icon, spinning all the time */}
								<motion.span
									variants={{
										rest: { scale: active ? 1.1 : 1 },
										hover: { scale: 1.2 },
									}}
									transition={{
										type: "spring",
										stiffness: 260,
										damping: 18,
									}}
									className="relative z-10 flex"
									style={{
										filter: glow,
									}}>
									<Icon3DModel
										icon={item.icon}
										color={ICON_COLORS[index]}
										rimColor="#ffffff"
										metalness={0.35}
										roughness={0.35}
										emissive={0.08}
										motion="spin"
										size={40}
										phase={index * 0.8}
										reduceMotion={reduceMotion}
										minWidth={768}
									/>
								</motion.span>

								{/* Name tooltip */}
								<motion.span
									role="tooltip"
									variants={{
										rest: { opacity: 0, x: -8, scale: 0.9 },
										hover: { opacity: 1, x: 0, scale: 1 },
									}}
									transition={{ duration: 0.2, ease: "easeOut" }}
									className="pointer-events-none absolute left-full ml-5 whitespace-nowrap rounded-lg bg-gray-800 px-3 py-1.5 text-sm font-medium text-gray-50 shadow-lg ring-1 ring-white/10">
									<span className="absolute -left-1 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 bg-gray-800" />
									{item.name}
								</motion.span>
							</motion.button>
						</li>
					);
				})}
			</ul>
		</div>
	);
};

export default Sidebar;
