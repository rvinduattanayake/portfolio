import {
	SiReact,
	SiTypescript,
	SiJavascript,
	SiPhp,
	SiHtml5,
	SiTailwindcss,
	SiBootstrap,
	SiJquery,
	SiJson,
	SiGit,
	SiGithub,
	SiXampp,
	SiPhpmyadmin,
	SiDotnet,
	SiSqlite,
	SiTrello,
	SiR,
	SiRstudioide,
	SiGoogleforms,
	SiNextdotjs,
	SiPython,
	SiNodedotjs,
	SiMongodb,
	SiPostgresql,
	SiLaravel,
	SiFirebase,
	SiVite,
	SiExpress,
	SiPrisma,
	SiFlask,
	SiTensorflow,
	SiScikitlearn,
	SiGooglecloud,
	SiVercel,
	SiShadcnui,
	SiDaisyui,
	SiReactrouter,
	SiLivewire,
	SiInertia,
	SiGooglegemini,
	SiOpengl,
	SiDiscord,
	SiHuggingface,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { PiMicrosoftExcelLogoFill } from "react-icons/pi";
import {
	TbBrandCss3,
	TbBrandMysql,
	TbBrandNetbeans,
	TbBrandCSharp,
	TbApi,
	TbAppWindow,
	TbDatabase,
	TbSitemap,
	TbBox,
	TbShieldSearch,
	TbUserShield,
	TbLock,
	TbEyeOff,
	TbListDetails,
	TbHandStop,
	TbHourglass,
	TbShieldLock,
	TbKey,
	TbChartBar,
	TbChartDots,
	TbChartHistogram,
	TbSquareRoot2,
	TbClipboardList,
	TbChartPie,
	TbCode,
} from "react-icons/tb";

// Brand logos in their brand colours; concepts get a matching symbol.
const techIcons = {
	// Web
	React: [SiReact, "#149ECA"],
	TypeScript: [SiTypescript, "#3178C6"],
	JavaScript: [SiJavascript, "#E8C600"],
	PHP: [SiPhp, "#777BB4"],
	MySQL: [TbBrandMysql, "#00758F"],
	HTML: [SiHtml5, "#E34F26"],
	CSS: [TbBrandCss3, "#1572B6"],
	"Tailwind CSS": [SiTailwindcss, "#06B6D4"],
	Bootstrap: [SiBootstrap, "#7952B3"],
	jQuery: [SiJquery, "#0769AD"],
	"AJAX / JSON": [SiJson, "#1F2937"],
	"REST APIs": [TbApi, "#0EA5E9"],

	// Software
	Java: [FaJava, "#E76F00"],
	"Java Swing": [TbAppWindow, "#E76F00"],
	JDBC: [TbDatabase, "#5382A1"],
	"C#": [TbBrandCSharp, "#68217A"],
	"ASP.NET Core MVC": [SiDotnet, "#512BD4"],
	".NET 8": [SiDotnet, "#512BD4"],
	SQLite: [SiSqlite, "#003B57"],
	"MVC Architecture": [TbSitemap, "#0F766E"],
	OOP: [TbBox, "#B45309"],

	// Security
	"Security Assessment": [TbShieldSearch, "#DC2626"],
	"Role-Based Access Control": [TbUserShield, "#7C3AED"],
	"AES-256-GCM Encryption": [TbLock, "#059669"],
	"Data Masking": [TbEyeOff, "#475569"],
	"Audit Logging": [TbListDetails, "#D97706"],
	"Login Throttling": [TbHandStop, "#E11D48"],
	"Session Timeout": [TbHourglass, "#0284C7"],
	"CSRF Protection": [TbShieldLock, "#16A34A"],
	"Password Hashing": [TbKey, "#CA8A04"],

	// Data
	R: [SiR, "#276DC3"],
	"Descriptive Statistics": [TbChartBar, "#2563EB"],
	"Hypothesis Testing": [TbChartDots, "#9333EA"],
	"One-Sample T-Test": [TbChartHistogram, "#0D9488"],
	"Chi-Square Test": [TbSquareRoot2, "#EA580C"],
	"Survey Design": [TbClipboardList, "#7248B9"],
	"Data Visualisation": [TbChartPie, "#DB2777"],

	// Tools
	Git: [SiGit, "#F05032"],
	GitHub: [SiGithub, "#181717"],
	"VS Code": [VscVscode, "#007ACC"],
	XAMPP: [SiXampp, "#FB7A24"],
	phpMyAdmin: [SiPhpmyadmin, "#6C78AF"],
	NetBeans: [TbBrandNetbeans, "#1B6AC6"],
	Trello: [SiTrello, "#0052CC"],
	RStudio: [SiRstudioide, "#75AADB"],
	"Google Forms": [SiGoogleforms, "#7248B9"],
	"Microsoft Excel": [PiMicrosoftExcelLogoFill, "#217346"],

	// Other project tech
	"Next.js": [SiNextdotjs, "#000000"],
	Python: [SiPython, "#3776AB"],
	"Node.js": [SiNodedotjs, "#5FA04E"],
	MongoDB: [SiMongodb, "#47A248"],
	PostgreSQL: [SiPostgresql, "#4169E1"],
	Laravel: [SiLaravel, "#FF2D20"],
	Firebase: [SiFirebase, "#DD2C00"],
	Vite: [SiVite, "#646CFF"],
	Express: [SiExpress, "#000000"],
	Prisma: [SiPrisma, "#2D3748"],
	Flask: [SiFlask, "#000000"],
	TensorFlow: [SiTensorflow, "#FF6F00"],
	"scikit-learn": [SiScikitlearn, "#F7931E"],
	"Google Cloud": [SiGooglecloud, "#4285F4"],
	"Vercel Blob": [SiVercel, "#000000"],
	"shadcn/ui": [SiShadcnui, "#000000"],
	"daisyUI": [SiDaisyui, "#1AD1A5"],
	"React Router": [SiReactrouter, "#CA4245"],
	Livewire: [SiLivewire, "#FB70A9"],
	"Inertia.js": [SiInertia, "#9553E9"],
	"Gemini API": [SiGooglegemini, "#8E75B2"],
	OpenGL: [SiOpengl, "#5586A4"],
	"Discord.py": [SiDiscord, "#5865F2"],
	Transformers: [SiHuggingface, "#FFB000"],
};

// Other spellings used in json/data.json
const aliases = {
	MySQLi: "MySQL",
	HTML5: "HTML",
	CSS3: "CSS",
	"Bootstrap 5": "Bootstrap",
	ReactJS: "React",
	NextJS: "Next.js",
	NodeJS: "Node.js",
	Typescript: "TypeScript",
	Javascript: "JavaScript",
	JS: "JavaScript",
	TailwindCSS: "Tailwind CSS",
	Tensorflow: "TensorFlow",
	Sklearn: "scikit-learn",
	GCP: "Google Cloud",
	"Shadcn UI": "shadcn/ui",
	"Daisy UI": "daisyUI",
};

/**
 * A coloured logo on a small white badge. The badge is always white (a literal
 * colour, not the theme variable), so brand colours read well in light mode,
 * dark mode and on the black highlighted tags.
 */
export function TechIcon({ name, size = "md" }) {
	const [Icon, color] = techIcons[aliases[name] ?? name] ?? [TbCode, "#6B7280"];
	const box =
		size === "sm"
			? "w-6 h-6 rounded-md [&>svg]:w-4 [&>svg]:h-4"
			: "w-7 h-7 rounded-full [&>svg]:w-[1.1rem] [&>svg]:h-[1.1rem]";
	return (
		<span
			aria-hidden="true"
			className={`${box} inline-flex shrink-0 items-center justify-center bg-[#fff] shadow-sm ring-1 ring-[#00000014]`}
			style={{ color }}>
			<Icon />
		</span>
	);
}
