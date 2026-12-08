"use client";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faHome,
	faUser,
	faFolderOpen,
	faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import { motion, useReducedMotion } from "framer-motion";

const navItems = [
	{
		icon: faHome,
		name: "Home",
		label: "Go to Home section",
		anchor: "home",
		face: "from-sky-300 to-blue-600",
		depth: "text-blue-900",
		glow: "rgba(59,130,246,0.55)",
	},
	{
		icon: faUser,
		name: "About Me",
		label: "Go to About section",
		anchor: "about",
		face: "from-emerald-300 to-teal-600",
		depth: "text-teal-900",
		glow: "rgba(20,184,166,0.55)",
	},
	{
		icon: faFolderOpen,
		name: "My Projects",
		label: "Go to Projects section",
		anchor: "projects",
		face: "from-amber-200 to-orange-500",
		depth: "text-orange-900",
		glow: "rgba(249,115,22,0.55)",
	},
	{
		icon: faEnvelope,
		name: "Get in Touch",
		label: "Go to Contact section",
		anchor: "contact",
		face: "from-fuchsia-300 to-purple-600",
		depth: "text-purple-900",
		glow: "rgba(168,85,247,0.55)",
	},
];

// Number of stacked layers behind the icon face, used to fake an extruded 3D glyph.
const DEPTH_LAYERS = 5;

const Icon3D = ({ item, active, reduceMotion }) => {
	const iconVariants = {
		rest: { rotateY: 0, rotateX: 0, z: 0, scale: active ? 1.1 : 1 },
		hover: reduceMotion
			? { scale: 1.15 }
			: {
					rotateY: [0, 360],
					rotateX: [0, -15, 0],
					z: 12,
					scale: 1.2,
					transition: { duration: 0.9, ease: "easeInOut" },
			  },
	};

	return (
		<motion.span
			variants={iconVariants}
			transition={{ type: "spring", stiffness: 260, damping: 18 }}
			className="relative z-10 flex items-center justify-center"
			style={{ transformStyle: "preserve-3d" }}>
			{/* Extrusion layers */}
			{Array.from({ length: DEPTH_LAYERS }).map((_, i) => (
				<span
					key={i}
					aria-hidden="true"
					className={`absolute inset-0 flex items-center justify-center ${item.depth}`}
					style={{
						transform: `translateZ(${-(i + 1)}px)`,
						opacity: 1 - i * 0.12,
					}}>
					<FontAwesomeIcon icon={item.icon} className="text-xl" />
				</span>
			))}
			{/* Front face */}
			<span
				className="relative flex items-center justify-center"
				style={{ transform: "translateZ(1px)" }}>
				<FontAwesomeIcon
					icon={item.icon}
					className="text-xl text-white"
					style={{
						filter: `drop-shadow(0 0 6px ${item.glow})`,
					}}
				/>
			</span>
		</motion.span>
	);
};

const Sidebar = () => {
	const [activeIndex, setActiveIndex] = useState(0);
	const reduceMotion = useReducedMotion();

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

								{/* Glowing 3D tile that appears behind the icon on hover */}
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
									className={`absolute inset-0 rounded-xl bg-gradient-to-br ${item.face}`}
									style={{
										boxShadow: `0 4px 0 rgba(0,0,0,0.35), 0 8px 18px ${item.glow}`,
									}}
								/>

								<Icon3D
									item={item}
									active={active}
									reduceMotion={reduceMotion}
								/>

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
