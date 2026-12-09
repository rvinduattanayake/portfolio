"use client";
import { motion, useReducedMotion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";

/**
 * Two stacked chevrons that slide down and fade in a staggered, endless loop.
 * Shows still when the visitor prefers reduced motion.
 */
export default function ScrollArrow({ className = "" }) {
	const reduceMotion = useReducedMotion();

	return (
		<span
			aria-hidden="true"
			className={`flex flex-col items-center text-gray-500 ${className}`}>
			{[0, 1].map((i) => (
				<motion.span
					key={i}
					className={`flex ${i === 1 ? "-mt-6" : ""}`}
					animate={
						reduceMotion
							? { opacity: 1 }
							: { y: [-8, 8], opacity: [0, 1, 0] }
					}
					transition={{
						duration: 1.6,
						repeat: Infinity,
						ease: "easeInOut",
						delay: i * 0.25,
					}}>
					<FontAwesomeIcon icon={faChevronDown} className="text-5xl" />
				</motion.span>
			))}
		</span>
	);
}
