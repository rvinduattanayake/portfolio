"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "framer-motion";

// Number of stacked layers behind the icon face, used to fake an extruded 3D glyph.
const DEPTH_LAYERS = 5;

/**
 * Extruded 3D icon that spins on the parent's "hover" variant
 * (or continuously when `spinAlways` is set).
 * Must be rendered inside a motion element that sets `initial="rest"`
 * and `whileHover="hover"`, with a CSS perspective.
 */
const Icon3D = ({
	icon,
	depth,
	glow,
	active = false,
	reduceMotion = false,
	sizeClass = "text-xl",
	spinAlways = false,
	spinDelay = 0,
}) => {
	const continuousSpin = spinAlways && !reduceMotion;

	const variants = {
		rest: { rotateY: 0, rotateX: 0, z: 0, scale: active ? 1.1 : 1 },
		hover: reduceMotion
			? { scale: 1.15 }
			: continuousSpin
			? { z: 12, scale: 1.2 }
			: {
					rotateY: [0, 360],
					rotateX: [0, -15, 0],
					z: 12,
					scale: 1.2,
					transition: { duration: 0.9, ease: "easeInOut" },
			  },
	};

	const icon3d = (
		<motion.span
			variants={variants}
			transition={{ type: "spring", stiffness: 260, damping: 18 }}
			className="relative z-10 flex items-center justify-center"
			style={{ transformStyle: "preserve-3d" }}>
			{Array.from({ length: DEPTH_LAYERS }).map((_, i) => (
				<span
					key={i}
					aria-hidden="true"
					className={`absolute inset-0 flex items-center justify-center ${depth}`}
					style={{
						transform: `translateZ(${-(i + 1)}px)`,
						opacity: 1 - i * 0.12,
					}}>
					<FontAwesomeIcon icon={icon} className={sizeClass} />
				</span>
			))}
			<span
				className="relative flex items-center justify-center"
				style={{ transform: "translateZ(1px)" }}>
				<FontAwesomeIcon
					icon={icon}
					className={`${sizeClass} text-white`}
					style={{ filter: `drop-shadow(0 0 6px ${glow})` }}
				/>
			</span>
		</motion.span>
	);

	if (!continuousSpin) return icon3d;

	// Continuous spin wrapper; the inner span still reacts to the parent's hover variants.
	return (
		<motion.span
			animate={{ rotateY: 360 }}
			transition={{
				duration: 3,
				ease: "linear",
				repeat: Infinity,
				delay: spinDelay,
			}}
			className="relative z-10 flex items-center justify-center"
			style={{ transformStyle: "preserve-3d" }}>
			{icon3d}
		</motion.span>
	);
};

export default Icon3D;
