"use client";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";

// Switches between the light and dark theme and remembers the choice.
// The first paint is handled by the inline script in app/layout.jsx.
export default function ThemeToggle({ className = "" }) {
	const [isDark, setIsDark] = useState(null);

	useEffect(() => {
		setIsDark(document.documentElement.classList.contains("dark"));
	}, []);

	const toggle = () => {
		const next = !isDark;
		document.documentElement.classList.toggle("dark", next);
		try {
			localStorage.setItem("theme", next ? "dark" : "light");
		} catch {}
		setIsDark(next);
	};

	const label = isDark ? "Switch to light mode" : "Switch to dark mode";

	return (
		<button
			type="button"
			onClick={toggle}
			aria-label={label}
			title={label}
			className={`flex items-center justify-center w-10 h-10 rounded-full text-xl transition-colors duration-300 hover:bg-gray-300/50 ${className}`}>
			{isDark !== null && (
				<FontAwesomeIcon icon={isDark ? faSun : faMoon} className="w-5 h-5" />
			)}
		</button>
	);
}
