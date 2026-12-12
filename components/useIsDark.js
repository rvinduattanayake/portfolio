"use client";
import { useEffect, useState } from "react";

// Tracks the .dark class the theme toggle puts on <html>.
export default function useIsDark() {
	const [isDark, setIsDark] = useState(false);
	useEffect(() => {
		const html = document.documentElement;
		const update = () => setIsDark(html.classList.contains("dark"));
		update();
		const observer = new MutationObserver(update);
		observer.observe(html, { attributes: true, attributeFilter: ["class"] });
		return () => observer.disconnect();
	}, []);
	return isDark;
}
