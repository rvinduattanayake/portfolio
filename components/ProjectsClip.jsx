"use client";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Looping clip of Ravindu building projects with different technologies.
 * Fills its (relative) parent like next/image `fill` + object-cover.
 * Visitors who prefer reduced motion see the still poster instead.
 *
 * Mobile notes:
 * - iPhones/iPads don't reliably play WebM, so an H.264 MP4 is offered first;
 *   if it is missing the browser falls through to the WebM source.
 * - React doesn't write the `muted` attribute into server-rendered HTML, and
 *   mobile browsers only autoplay muted video, so it is set on the element and
 *   playback is started from code.
 */
export default function ProjectsClip() {
	const reduceMotion = useReducedMotion();
	const videoRef = useRef(null);

	useEffect(() => {
		const video = videoRef.current;
		if (!video) return;
		if (reduceMotion) {
			video.pause();
			return;
		}
		video.muted = true;
		video.defaultMuted = true;
		video.setAttribute("muted", "");
		const play = () => video.play().catch(() => {});
		play();
		// Retry once the page becomes visible again (iOS pauses it in the background).
		const onVisible = () => {
			if (document.visibilityState === "visible") play();
		};
		document.addEventListener("visibilitychange", onVisible);
		return () => document.removeEventListener("visibilitychange", onVisible);
	}, [reduceMotion]);

	return (
		<video
			ref={videoRef}
			className="absolute inset-0 h-full w-full object-cover"
			poster="/image/projects-dev-poster.jpg"
			autoPlay={!reduceMotion}
			loop
			muted
			playsInline
			disablePictureInPicture
			preload={reduceMotion ? "none" : "auto"}
			aria-label="Ravindu building projects with React, TypeScript, PHP, MySQL, jQuery and R">
			<source src="/video/projects-dev.mp4" type="video/mp4" />
			<source src="/video/projects-dev.webm" type="video/webm" />
		</video>
	);
}
