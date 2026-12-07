"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";

// Floating button that appears after scrolling down and smoothly returns to the top.
export default function BackToTop() {
	const [visible, setVisible] = useState(false);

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
					onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
					initial={{ opacity: 0, scale: 0.6, y: 20 }}
					animate={{ opacity: 1, scale: 1, y: 0 }}
					exit={{ opacity: 0, scale: 0.6, y: 20 }}
					whileHover={{ scale: 1.12 }}
					whileTap={{ scale: 0.9 }}
					transition={{ type: "spring", stiffness: 400, damping: 20 }}
					className="skill-glow fixed bottom-6 right-6 md:bottom-10 md:right-10 z-40 w-12 h-12 rounded-full bg-gray-700 text-white shadow-lg flex items-center justify-center cursor-pointer">
					<FontAwesomeIcon icon={faArrowUp} className="w-4 h-4" />
				</motion.button>
			)}
		</AnimatePresence>
	);
}
