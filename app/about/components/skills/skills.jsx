"use client";
import { motion } from "framer-motion";
import { TechIcon } from "@/components/TechIcon";

// Everything I have used in my projects, in one list. highlight: true marks the main skills.
const techStack = [
	// Web development (Walawwa Rockside, Outfit Clothing, Black Forge)
	{ name: "React", highlight: true },
	{ name: "TypeScript", highlight: false },
	{ name: "JavaScript", highlight: false },
	{ name: "PHP", highlight: true },
	{ name: "MySQL", highlight: true },
	{ name: "HTML", highlight: false },
	{ name: "CSS", highlight: false },
	{ name: "Tailwind CSS", highlight: false },
	{ name: "Bootstrap", highlight: false },
	{ name: "jQuery", highlight: false },
	{ name: "AJAX / JSON", highlight: false },
	{ name: "REST APIs", highlight: false },
	// Software development (S M Chemicals, Library Management System)
	{ name: "Java", highlight: true },
	{ name: "Java Swing", highlight: false },
	{ name: "JDBC", highlight: false },
	{ name: "C#", highlight: true },
	{ name: "ASP.NET Core MVC", highlight: false },
	{ name: ".NET 8", highlight: false },
	{ name: "SQLite", highlight: false },
	{ name: "MVC Architecture", highlight: false },
	{ name: "OOP", highlight: false },
	// Information security (Walawwa Rockside)
	{ name: "Security Assessment", highlight: true },
	{ name: "Role-Based Access Control", highlight: true },
	{ name: "AES-256-GCM Encryption", highlight: false },
	{ name: "Data Masking", highlight: false },
	{ name: "Audit Logging", highlight: false },
	{ name: "Login Throttling", highlight: false },
	{ name: "Session Timeout", highlight: false },
	{ name: "CSRF Protection", highlight: false },
	{ name: "Password Hashing", highlight: false },
	// Data analysis (Diet, Physical Activity & Academic Performance research)
	{ name: "R", highlight: true },
	{ name: "Descriptive Statistics", highlight: false },
	{ name: "Hypothesis Testing", highlight: false },
	{ name: "One-Sample T-Test", highlight: false },
	{ name: "Chi-Square Test", highlight: false },
	{ name: "Survey Design", highlight: false },
	{ name: "Data Visualisation", highlight: false },
];

const tools = [
	"Git",
	"GitHub",
	"VS Code",
	"NetBeans",
	"XAMPP",
	"phpMyAdmin",
	"RStudio",
	"Trello",
	"Google Forms",
	"Microsoft Excel",
];

const tagVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1 },
};

function SkillDetails() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      {/* Languages & Frameworks Section */}
      <motion.div
        className="bg-white/40 border border-gray-300/30 rounded-2xl p-8 shadow-sm"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-2xl font-semibold text-black mb-6 text-center">
          Technology Stack
        </h3>
        <motion.div
          className="flex flex-wrap justify-center gap-3"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } } }}
          initial="hidden"
          animate="show"
        >
          {techStack.map((skill) => (
            <motion.span
              key={skill.name}
              variants={tagVariants}
              whileHover={{ scale: 1.12, y: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className={`skill-glow pl-1 pr-4 py-1 rounded-full text-sm font-medium transition-[box-shadow,background-color] duration-300 cursor-default flex items-center gap-2
                ${
                  skill.highlight
                    ? "bg-black text-white shadow-md border-black z-10"
                    : "bg-gradient-to-r from-gray-200/60 to-white/40 border border-gray-400/40 text-black hover:bg-white/60"
                }`}
            >
              <TechIcon name={skill.name} />
              {skill.name}
              {skill.highlight && (
                <span className="text-yellow-400 text-[10px] animate-pulse">✦</span>
              )}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>

      {/* Tools Section */}
      <motion.div
        className="bg-white/20 border border-gray-300/20 rounded-2xl p-8"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 className="text-xl font-medium text-gray-500 mb-6 text-center uppercase tracking-wider">
          Infrastructure & Tools
        </h3>
        <motion.div
          className="flex flex-wrap justify-center gap-3"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } } }}
          initial="hidden"
          animate="show"
        >
          {tools.map((tool) => (
            <motion.span
              key={tool}
              variants={tagVariants}
              whileHover={{ scale: 1.12, y: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="skill-glow cursor-default transition-[box-shadow,background-color] duration-300 hover:bg-gray-300/60 inline-flex items-center gap-2 pl-1 pr-4 py-1 bg-gray-300/30 border border-gray-400/20 rounded-lg text-gray-600 text-xs font-medium"
            >
              <TechIcon name={tool} size="sm" />
              {tool}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function Skills() {
	return (
		<div className="relative">
			<div className="mx-auto container px-6 py-20">
				<motion.div
					initial={{ opacity: 0, y: -20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					className="text-center space-y-4 mb-12">
					<h2 className="text-5xl font-bold bg-gradient-to-r from-black to-gray-600 bg-clip-text text-transparent">
						Skills & Expertise
					</h2>
					<p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
						The technologies and tools I have used across my web, software,
						security and data analysis projects.
					</p>
				</motion.div>

				<SkillDetails />
			</div>
		</div>
	);
}
