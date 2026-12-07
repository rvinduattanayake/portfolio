"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { CodepenIcon, MonitorIcon, ShieldIcon, ChartIcon } from "./icons";
import { TechIcon } from "@/components/TechIcon";

// Only what I have used in my projects. highlight: true marks the main skills.
const skillCategories = {
	web: {
		title: "Web Development",
		icon: CodepenIcon,
		description: "Building modern, responsive web applications",
		// Walawwa Rockside, Outfit Clothing, Black Forge
		languages: [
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
		],
		tools: ["Git", "GitHub", "VS Code", "XAMPP", "phpMyAdmin"],
	},
	software: {
		title: "Software Development",
		icon: MonitorIcon,
		description: "Desktop and web applications with Java and .NET",
		// S M Chemicals Management System, Library Management System
		languages: [
			{ name: "Java", highlight: true },
			{ name: "Java Swing", highlight: false },
			{ name: "JDBC", highlight: false },
			{ name: "C#", highlight: true },
			{ name: "ASP.NET Core MVC", highlight: false },
			{ name: ".NET 8", highlight: false },
			{ name: "SQLite", highlight: false },
			{ name: "MySQL", highlight: false },
			{ name: "MVC Architecture", highlight: false },
			{ name: "OOP", highlight: false },
		],
		tools: ["NetBeans", "VS Code", "Git", "GitHub", "Trello"],
	},
	security: {
		title: "Information Security",
		icon: ShieldIcon,
		description: "Protecting data with access control and encryption",
		// Walawwa Rockside Customer Information Security System
		languages: [
			{ name: "Security Assessment", highlight: true },
			{ name: "Role-Based Access Control", highlight: true },
			{ name: "AES-256-GCM Encryption", highlight: false },
			{ name: "Data Masking", highlight: false },
			{ name: "Audit Logging", highlight: false },
			{ name: "Login Throttling", highlight: false },
			{ name: "Session Timeout", highlight: false },
			{ name: "CSRF Protection", highlight: false },
			{ name: "Password Hashing", highlight: false },
		],
		tools: ["PHP", "MySQL", "XAMPP"],
	},
	data: {
		title: "Data Analysis",
		icon: ChartIcon,
		description: "Collecting, analysing and presenting data",
		// Diet, Physical Activity & Academic Performance research
		languages: [
			{ name: "R", highlight: true },
			{ name: "Descriptive Statistics", highlight: false },
			{ name: "Hypothesis Testing", highlight: false },
			{ name: "One-Sample T-Test", highlight: false },
			{ name: "Chi-Square Test", highlight: false },
			{ name: "Survey Design", highlight: false },
			{ name: "Data Visualisation", highlight: false },
		],
		tools: ["RStudio", "Google Forms", "Microsoft Excel"],
	},
};

function SkillCard({ skill, isSelected, onClick }) {
	const Icon = skill.icon;

	return (
		<motion.div
			onClick={onClick}
			className={`relative cursor-pointer group p-6 rounded-2xl border transition-all duration-300 ${
				isSelected
					? "bg-white/20 border-black border-2 shadow-lg"
					: "bg-white/10 border-gray-300/20 hover:bg-white/20 hover:border-gray-300/30"
			}`}
			whileHover={{ scale: 1.03 }}
			whileTap={{ scale: 0.97 }}
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3 }}>
			{/* Glow effect - removed for selected state */}
			{!isSelected && (
				<div className="absolute inset-0 rounded-2xl transition-opacity duration-300 opacity-0 group-hover:opacity-50 bg-gradient-to-r from-gray-400/20 to-gray-600/20 blur-xl" />
			)}

			<div className="relative z-10 flex flex-col items-center text-center space-y-4">
				<div
					className={`p-4 rounded-xl transition-all duration-300 ${
						isSelected ? "bg-white/30" : "bg-white/10 group-hover:bg-white/20"
					}`}>
					<Icon className="w-8 h-8 text-black" />
				</div>
				<div>
					<h3 className="font-semibold text-black text-lg mb-2">
						{skill.title}
					</h3>
					<p className="text-gray-600 text-sm leading-relaxed">
						{skill.description}
					</p>
				</div>
			</div>
		</motion.div>
	);
}
const tagVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1 },
};

function SkillDetails({ selectedSkill }) {
  if (!selectedSkill) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="mt-12 space-y-8"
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
          key={selectedSkill.title}
          className="flex flex-wrap justify-center gap-3"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } } }}
          initial="hidden"
          animate="show"
        >
          {selectedSkill.languages.map((skill) => (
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
          key={selectedSkill.title + "-tools"}
          className="flex flex-wrap justify-center gap-3"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } } }}
          initial="hidden"
          animate="show"
        >
          {selectedSkill.tools.map((tool) => (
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
	const [selectedCategory, setSelectedCategory] = useState("web");
	return (
		<div className="relative">
			<div className="mx-auto container px-6 py-20">
				<motion.div
					initial={{ opacity: 0, y: -20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					className="text-center space-y-4 mb-16">
					<h2 className="text-5xl font-bold bg-gradient-to-r from-black to-gray-600 bg-clip-text text-transparent">
						Skills & Expertise
					</h2>
					<p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
						Explore my technical skills across different domains. Click on any
						category to see the specific technologies and tools I work with.
					</p>
				</motion.div>

				{/* Skill Categories Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
					{Object.entries(skillCategories).map(([key, skill], index) => (
						<motion.div
							key={key}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ delay: index * 0.1 }}>
							<SkillCard
								skill={skill}
								isSelected={selectedCategory === key}
								onClick={() => setSelectedCategory(key)}
							/>
						</motion.div>
					))}
				</div>

				{/* Skill Details */}
				<AnimatePresence mode="wait">
					<SkillDetails selectedSkill={skillCategories[selectedCategory]} />
				</AnimatePresence>
			</div>
		</div>
	);
}
