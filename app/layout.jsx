import "./globals.css";
import { Poppins, Jost } from "next/font/google";
import Navbar from "@/components/Navbar";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false;
import { Analytics } from "@vercel/analytics/react";
import ClientTopProgressBar from "@/components/ClientTopProgressBar";
import BackToTop from "@/components/BackToTop";

const poppins = Poppins({
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700"],
	style: ["normal", "italic"],
	display: "swap",
	variable: "--font-poppins",
});

const jost = Jost({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	display: "swap",
	variable: "--font-jost",
});

export const metadata = {
	metadataBase: new URL("https://portfolio-liart-six-63.vercel.app"),
	title: "Ravindu | Portfolio",

	description:
		"Ravindu, a Computer Science undergraduate with a strong interest in full-stack web development.",

	author: "Ravindu Attanayake",
	siteUrl: "https://portfolio-liart-six-63.vercel.app",
	applicationName: "Ravindu",

	keywords: [
		"ravindu",
		"ravindu attanayake",
		"computer science student",
		"full stack developer",
	],

	openGraph: {
		type: "website",
		url: "https://portfolio-liart-six-63.vercel.app",
		title: "Ravindu | Portfolio",
		siteName: "Ravindu | Portfolio",
		description: "My name is Ravindu. This is my portfolio website.",
		images: [
			{
				url: "/og-image-rev.png",
				alt: "Ravindu Portfolio",
				width: 1200,
				height: 630,
			},
		],
	},
};

const jsonLd = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: "Ravindu Attanayake",
	url: "https://portfolio-liart-six-63.vercel.app",
	jobTitle: "Computer Science Undergraduate",
	sameAs: [
		"https://github.com/rvinduattanayake",
		"https://www.linkedin.com/in/ravindu02",
	],
};

const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark")}catch(e){}})();`;

export default function RootLayout({ children }) {
	return (
		<html
			lang="en"
			className={`${poppins.variable} ${jost.variable}`}
			suppressHydrationWarning>
			<head>
				{/* Apply the saved (or system) theme before the first paint, so there is no flash */}
				<script dangerouslySetInnerHTML={{ __html: themeScript }} />
			</head>
			<body>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>
				<ClientTopProgressBar />
				<Navbar />
				{children}
				<BackToTop />
				<Analytics />
			</body>
		</html>
	);
}
