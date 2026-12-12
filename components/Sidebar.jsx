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

// Each icon gets its own bright, saturated colour so it reads at a glance on the
// sidebar in both themes (dark grey in light mode, light grey in dark mode).
// Dark mode uses slightly deeper shades so they don't wash out on light grey.
const ICON_COLORS = {
	light: ["#60a5fa", "#34d399", "#fbbf24", "#e879f9"],
	dark: ["#2563eb", "#059669", "#d97706", "#a21caf"],
};

const Sidebar = () => {
	const [activeIndex, setActiveIndex] = useState(0);
	const reduceMotion = useReducedMotion();
	const colors = ICON_COLORS[useIsDark() ? "dark" : "light"];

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

								{/* Glowing 3D tile (neutral, so the coloured icon stands out) on hover */}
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
									className="absolute inset-0 rounded-xl bg-gray-900"
									style={{
										boxShadow: `0 4px 0 rgba(0,0,0,0.35), 0 8px 18px ${item.glow}`,
									}}
								/>

								{/* Solid 3D model of the icon, gently swaying so its face stays visible */}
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
										filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.5))",
									}}>
									<Icon3DModel
										icon={item.icon}
										color={colors[index]}
										rimColor="#ffffff"
										metalness={0.1}
										roughness={0.4}
										emissive={0.25}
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
