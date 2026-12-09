"use client";
import { useReducedMotion } from "framer-motion";

/**
 * Looping clip of Ravindu building projects with different technologies.
 * Fills its (relative) parent like next/image `fill` + object-cover.
 * Visitors who prefer reduced motion see the still poster instead.
 */
export default function ProjectsClip() {
	const reduceMotion = useReducedMotion();

	return (
		<video
			key={reduceMotion ? "still" : "playing"}
			className="absolute inset-0 h-full w-full object-cover"
			src="/video/projects-dev.webm"
			poster="/image/projects-dev-poster.jpg"
			autoPlay={!reduceMotion}
			loop
			muted
			playsInline
			preload={reduceMotion ? "none" : "auto"}
			aria-label="Ravindu building projects with React, TypeScript, PHP, MySQL, jQuery and R"
		/>
	);
}
