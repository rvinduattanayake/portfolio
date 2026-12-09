"use client";
import { useEffect, useState } from "react";
import {
	AnimatePresence,
	motion,
	useReducedMotion,
	useScroll,
	useSpring,
} from "framer-motion";

// Slim, rounded up arrow (stem + chevron head).
function UpArrow() {
	return (
		<svg
			viewBox="0 0 24 24"
			className="w-5 h-5"
			fill="none"
			stroke="currentColor"
			strokeWidth="2.4"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true">
			<path d="M12 19V5" />
			<path d="M6 11l6-6 6 6" />
		</svg>
	);
}

/**
 * Floating button that appears after scrolling down and smoothly returns to the top.
 * A ring around it fills with scroll progress, the arrow floats upward on a loop,
 * and on hover the arrow launches out the top and rises back in from below.
 */
export default function BackToTop() {
	const [visible, setVisible] = useState(false);
	const reduceMotion = useReducedMotion();
	const { scrollYProgress } = useScroll();
	const progress = useSpring(scrollYProgress, {
		stiffness: 120,
		damping: 25,
		restDelta: 0.001,
	});

	useEffect(() => {
		const onScroll = () => setVisible(window.scrollY > 500);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return (
		<AnimatePresence>
			{visible && (
				<motion.button
					type="button"
					aria-label="Back to top"
					title="Back to top"
					onClick={() =>
						window.scrollTo({
							top: 0,
							behavior: reduceMotion ? "auto" : "smooth",
						})
					}
					initial={{ opacity: 0, scale: 0.6, y: 20 }}
					animate={{ opacity: 1, scale: 1, y: 0 }}
					exit={{ opacity: 0, scale: 0.6, y: 20 }}
					whileHover="hover"
					whileFocus="hover"
					whileTap={{ scale: 0.9 }}
					transition={{ type: "spring", stiffness: 400, damping: 20 }}
					className="skill-glow group fixed bottom-6 right-6 md:bottom-10 md:right-10 z-40 w-14 h-14 rounded-full bg-gray-700 text-white shadow-lg flex items-center justify-center cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-gray-500">
					{/* Scroll-progress ring */}
					<svg
						viewBox="0 0 56 56"
						className="absolute inset-0 -rotate-90"
						aria-hidden="true">
						<circle
							cx="28"
							cy="28"
							r="25"
							fill="none"
							stroke="currentColor"
							strokeOpacity="0.18"
							strokeWidth="3"
						/>
						<motion.circle
							cx="28"
							cy="28"
							r="25"
							fill="none"
							stroke="currentColor"
							strokeWidth="3"
							strokeLinecap="round"
							style={{ pathLength: progress }}
						/>
					</svg>

					{/* Arrow: floats upward; on hover it launches out the top and rises back in */}
					<span className="relative w-6 h-6 overflow-hidden">
						<motion.span
							className="absolute inset-0 flex items-center justify-center"
							animate={reduceMotion ? undefined : { y: [2, -3, 2] }}
							transition={{
								duration: 1.6,
								repeat: Infinity,
								ease: "easeInOut",
							}}>
							<motion.span
								className="flex"
								variants={{
									hover: reduceMotion
										? {}
										: {
												y: [0, -28, 28, 0],
												transition: {
													duration: 0.6,
													times: [0, 0.4, 0.401, 1],
													ease: "easeInOut",
												},
										  },
								}}>
								<UpArrow />
							</motion.span>
						</motion.span>
					</span>
				</motion.button>
			)}
		</AnimatePresence>
	);
}
