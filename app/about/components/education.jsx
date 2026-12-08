import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faGraduationCap,
	faHandHoldingHeart,
	faPersonWalking,
	faMedal,
	faDharmachakra,
	faPalette,
	faBaseballBatBall,
	faUserShield,
	faStar,
	faXmark,
	faChevronLeft,
	faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Me4 from "@/public/image/me4.jpg";
import Me5 from "@/public/image/me5.jpg";
import Me6 from "@/public/image/me6.jpeg";
import Csr1 from "@/public/image/csr/csr-1.jpeg";
import Csr2 from "@/public/image/csr/csr-2.jpg";
import Csr3 from "@/public/image/csr/csr-3.jpg";
import Csr4 from "@/public/image/csr/csr-4.jpg";
import Csr5 from "@/public/image/csr/csr-5.jpg";
import Csr6 from "@/public/image/csr/csr-6.jpg";
import Interact1 from "@/public/image/interact/int-1.jpg";
import Interact2 from "@/public/image/interact/int-2.jpg";
import Interact3 from "@/public/image/interact/int-3.jpg";
import Interact4 from "@/public/image/interact/int-4.jpg";
import Cert1 from "@/public/image/certificate/cert-1.jpg";
import Sil1 from "@/public/image/sil/sil-1.jpg";
import Sil2 from "@/public/image/sil/sil-2.jpg";
import Sil3 from "@/public/image/sil/sil-3.jpg";
import Paint1 from "@/public/image/painting/paint-1.JPG";
import Paint2 from "@/public/image/painting/paint-2.JPG";
import Paint3 from "@/public/image/painting/paint-3.jpg";
import Cri1 from "@/public/image/cricket/cri-1.jpg";
import Cri2 from "@/public/image/cricket/cri-2.jpg";
import Cri3 from "@/public/image/cricket/cri-3.jpg";
import Cri5 from "@/public/image/cricket/cri-5.JPEG";
import Cri6 from "@/public/image/cricket/cri-6.JPEG";
import Cri7 from "@/public/image/cricket/cri-7.jpeg";
import Cri8 from "@/public/image/cricket/cri-8.jpeg";
import Cric1 from "@/public/image/cricket/cric-1.jpg";
import Cric2 from "@/public/image/cricket/cric-2.jpg";
import Cric3 from "@/public/image/cricket/cric-3.jpg";
import C1 from "@/public/image/cricket/c-1.jpg";
import C2 from "@/public/image/cricket/c-2.jpg";
import C3 from "@/public/image/cricket/c-3.jpg";
import C4 from "@/public/image/cricket/c-4.jpg";
import C5 from "@/public/image/cricket/c-5.jpg";
import C6 from "@/public/image/cricket/c-6.jpg";

function Wrapper({ children }) {
	return (
		<div className="mx-auto container gap-10 p-10 grid grid-cols-1 my-10">
			<motion.div
				className="flex justify-center items-start flex-col mb-5"
				initial={{
					opacity: 0,
					y: 50,
				}}
				whileInView={{
					opacity: 1,
					y: 0,
				}}
				transition={{
					delay: 0.3,
					duration: 0.8,
					type: "spring",
					stiffness: 100,
				}}>
				{children}
			</motion.div>
		</div>
	);
}

// Cards show at most this many photos; the rest open in the lightbox
const MAX_PHOTOS = 6;

// Single-column vertical timeline of cards, grouped by year, with optional photos
function TimelineList({ items, onPhotoClick }) {
	return (
		<div className="relative">
			{/* Timeline line, centred on the year markers */}
			<div
				aria-hidden="true"
				className="absolute left-5 -translate-x-1/2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-gray-400/70 via-gray-400/40 to-transparent"
			/>
			{items.map((achievement, index) => {
				const startsYear =
					index === 0 || items[index - 1].year !== achievement.year;
				const photos = achievement.photos ?? [];
				const hidden = photos.length - MAX_PHOTOS;
				return (
					<motion.div
						key={`${achievement.year}-${index}`}
						className="relative pb-6"
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, margin: "-50px" }}
						transition={{ duration: 0.5 }}>
						{/* Year marker on the line for the first entry of each year */}
						{startsYear && (
							<div className="relative z-10 mb-3 flex items-center gap-3">
								<div className="w-10 h-10 rounded-full bg-gray-200 ring-4 ring-white/10 flex items-center justify-center">
									<span className="text-xs font-bold text-gray-600">
										{achievement.year}
									</span>
								</div>
								<div className="flex-1 h-px bg-gradient-to-r from-gray-300 to-transparent" />
							</div>
						)}

						<div className="relative ml-14">
							{/* Dot connecting the card to the line */}
							<span
								aria-hidden="true"
								className="absolute -left-9 -translate-x-1/2 top-6 h-3 w-3 rounded-full bg-gray-400 ring-4 ring-gray-400/20"
							/>

							{/* Glassmorphism card with monochrome to color effect */}
							<div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-4 md:p-5 shadow-lg hover:bg-white/30 transition-all duration-300 hover:shadow-xl grayscale hover:grayscale-0">
								<div className="flex items-center gap-4">
									<div
										className={`aspect-square w-10 shrink-0 rounded-full bg-gradient-to-r ${achievement.color} flex items-center justify-center transition-all duration-300`}>
										<FontAwesomeIcon
											icon={achievement.icon}
											className="text-white h-5 w-5"
										/>
									</div>
									<div>
										<h3 className="font-medium">
											{achievement.title}
										</h3>
										<p className="text-sm">
											{achievement.subtitle}
										</p>
										<div className="text-xs text-gray-500 mt-1">
											{achievement.date}
										</div>
									</div>
								</div>
								{photos.length > 0 && (
									<div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4">
										{photos
											.slice(0, MAX_PHOTOS)
											.map((photo, i) => {
												const showMore =
													i === MAX_PHOTOS - 1 &&
													hidden > 0;
												return (
													<button
														key={i}
														type="button"
														onClick={() =>
															onPhotoClick(photos, i)
														}
														className="relative aspect-[4/3] overflow-hidden rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
														aria-label={
															showMore
																? `View all ${photos.length} photos`
																: `View photo: ${photo.caption}`
														}>
														<Image
															src={photo.src}
															alt={photo.caption}
															fill
															sizes="(max-width: 768px) 50vw, 320px"
															placeholder="blur"
															className="object-cover hover:scale-110 transition-transform duration-300"
														/>
														{showMore && (
															<span className="absolute inset-0 flex items-center justify-center bg-black/60 text-2xl font-semibold text-white">
																+{hidden + 1}
															</span>
														)}
													</button>
												);
											})}
									</div>
								)}
							</div>
						</div>
					</motion.div>
				);
			})}
		</div>
	);
}

export default function Education() {
	// Lightbox: the photo set of the clicked card and the index being viewed
	const [lightbox, setLightbox] = useState(null);
	const openLightbox = (photos, index) => setLightbox({ photos, index });
	const closeLightbox = () => setLightbox(null);
	const step = (delta) =>
		setLightbox((lb) => ({
			...lb,
			index: (lb.index + delta + lb.photos.length) % lb.photos.length,
		}));
	const activePhoto = lightbox ? lightbox.photos[lightbox.index] : null;
	const hasMultiple = lightbox?.photos.length > 1;

	// Keyboard: Escape closes, arrow keys browse
	useEffect(() => {
		if (!lightbox) return;
		const onKey = (e) => {
			if (e.key === "Escape") closeLightbox();
			else if (e.key === "ArrowRight") step(1);
			else if (e.key === "ArrowLeft") step(-1);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [lightbox]);

	const educationHistory = [
		{
			period: "Feb 2025 - Nov 2026",
			institution: "SLIIT City Uni",
			subtitle: "Higher Diploma in Information Technology (HDIT)",
			description:
				"Completed my Higher Diploma in Information Technology, building on the foundation from my Foundation Certificate and deepening my expertise in software engineering and systems development.",
		},
		{
			period: "Feb 2024 - Nov 2024",
			institution: "SLIIT City Uni",
			subtitle: "Foundation Certificate in Information Technology (FCIT)",
			description:
				"Completed the Foundation Certificate in Information Technology (FCIT), covering Mathematics, Computer Systems, Programming, Application Software Development, Systems Analysis and Design, Project Management, and Academic & English Communication.",
		},
		{
			period: "2008 - 2022",
			institution: "St. Sylvester's College",
			subtitle: "Primary & Secondary Education",
			description:
				"Completed my primary and secondary education, building the foundational academic base that led into pursuing further studies in Information Technology.",
		},
	];
	// Modules covered in the HDIT programme at SLIIT City Uni
	const hditModules = [
		{
			year: "Year 1",
			modules: [
				"Introduction to Programming (C / C++)",
				"Computing Fundamentals",
				"Data Communications & Computer Networks",
				"Business English & Communication Skills",
				"Mathematics for Computing",
				"Object Oriented Programming (Java)",
				"Web Application Development",
				"Software Engineering",
				"Database Management Systems",
				"Emerging Technologies and Frameworks",
			],
		},
		{
			year: "Year 2",
			modules: [
				"Operating Systems",
				"Probability and Statistics",
				"Data Communications & Computer Networks II",
				"Data Structures and Algorithms",
				"Human Computer Interaction",
				"Design & Analysis of Algorithms",
				"Professional Skills",
				"Computer Security",
				"Project & Professional Practice",
				"Data Systems",
				"Employability Skills Development",
			],
		},
	];
	const achievementsByYear = {
		2026: [
			{
				icon: faHandHoldingHeart,
				title: "Group Leader - CSR IT Day 2026",
				subtitle: "Led team Helping Hands at Malagane Maha Vidyalaya, Wariyapola, and conducted an interactive session on IoT & the Smart World (smart homes, smart cities and a quiz). Professional Skills Module - SLIIT City Uni",
				date: "Oct 2026",
				color: "from-sky-400 to-blue-600",
				photos: [
					{ src: Csr1, caption: "Team Helping Hands" },
					{ src: Csr2, caption: "My session on IoT & the Smart World" },
					{ src: Csr3, caption: "Interactive IoT & Smart World session" },
					{ src: Csr4, caption: "Distributing gifts to the school children" },
					{ src: Csr5, caption: "Delivering the Vote of Thanks" },
					{ src: Csr6, caption: "Malagane Maha Vidyalaya, Wariyapola" },
				],
			},
			{
				icon: faBaseballBatBall,
				activity: true,
				title: "Player - SLIIT Freshers Cricket Tournament 2026",
				subtitle: "Played for our team Kandy Strikers in the SLIIT Freshers Cricket Tournament 2026, organized by SLIIT Kandy Uni",
				date: "2026",
				color: "from-green-400 to-emerald-600",
				photos: [
					{ src: Cri7, caption: "Batting out in the field at the Freshers Cricket Tournament 2026" },
					{ src: Cri8, caption: "Our team, Kandy Strikers" },
				],
			},
		],
		2025: [
			{
				icon: faGraduationCap,
				title: "Completed First Year of HDIT",
				subtitle: "Higher Diploma in Information Technology (HDIT) - SLIIT City Uni",
				date: "2025",
				color: "from-yellow-400 to-orange-500",
			},
			{
				icon: faPalette,
				activity: true,
				title: "Participant - ArtScape 2025",
				subtitle: "Actively participated in the ArtScape painting event organized by SLIIT Uni, Kurunegala Center",
				date: "2025",
				color: "from-pink-400 to-rose-600",
				photos: [
					{ src: Paint1, caption: "Painting a coconut shell at ArtScape 2025" },
					{ src: Paint2, caption: "With fellow participants at ArtScape 2025" },
					{ src: Paint3, caption: "Painted coconut shells from ArtScape 2025" },
				],
			},
			{
				icon: faBaseballBatBall,
				activity: true,
				title: "Player - Annual Cricket Tournament 2025",
				subtitle: "Played in the annual cricket tournament of SLIIT Uni, Kurunegala Center",
				date: "2025",
				color: "from-green-400 to-emerald-600",
				photos: [
					{ src: Cri5, caption: "Batting at the Annual Cricket Tournament 2025" },
					{ src: Cri6, caption: "Fielding behind the batsman at the Annual Cricket Tournament 2025" },
				],
			},
		],
		2024: [
			{
				icon: faGraduationCap,
				title: "Completed Foundation Certificate in IT",
				subtitle: "Foundation Certificate in Information Technology (FCIT) - SLIIT City Uni",
				date: "Nov 2024",
				color: "from-yellow-400 to-orange-500",
			},
			{
				icon: faBaseballBatBall,
				activity: true,
				title: "Player - Annual Cricket Tournament 2024",
				subtitle: "Played in the annual cricket tournament of SLIIT Uni, Kurunegala Center",
				date: "2024",
				color: "from-green-400 to-emerald-600",
				photos: [
					{ src: Cri1, caption: "Batting at the Annual Cricket Tournament 2024" },
					{ src: Cri2, caption: "Team huddle on the field" },
					{ src: Cri3, caption: "Cheering on the team" },
				],
			},
		],
		2023: [
			{
				icon: faBaseballBatBall,
				activity: true,
				title: "Player - BLAZE Battle 2023",
				subtitle: "Played in the BLAZE Battle 2023 cricket tournament organized by SLIIT Uni, Kandy Center, where I both batted and bowled",
				date: "2023",
				color: "from-orange-400 to-amber-600",
				photos: [
					{ src: Cric1, caption: "Batting at BLAZE Battle 2023" },
					{ src: Cric2, caption: "Batting at BLAZE Battle 2023" },
					{ src: Cric3, caption: "With my batting partner at BLAZE Battle 2023" },
					{ src: C1, caption: "Bowling at BLAZE Battle 2023" },
					{ src: C2, caption: "Bowling at BLAZE Battle 2023" },
					{ src: C3, caption: "Bowling at BLAZE Battle 2023" },
					{ src: C4, caption: "Bowling at BLAZE Battle 2023" },
					{ src: C5, caption: "Bowling at BLAZE Battle 2023" },
					{ src: C6, caption: "Bowling at BLAZE Battle 2023" },
				],
			},
		],
		2018: [
			{
				icon: faMedal,
				title: "2nd Place - Cursive Writing, EXIMIOUS 2018",
				subtitle: "Won second place in the cursive writing competition at EXIMIOUS 2018, the English Day competitions of St. Sylvester's College",
				date: "2018",
				color: "from-amber-400 to-yellow-600",
				photos: [
					{ src: Cert1, caption: "Receiving my certificate from the school principal at EXIMIOUS 2018" },
				],
			},
		],
		2017: [
			{
				icon: faPersonWalking,
				activity: true,
				title: "Participant - Walk of Fame 2017",
				subtitle: "Took part in the Walk of Fame organized by the Interact Club of St. Sylvester's College, sponsored by the Rotary Club of Kandy",
				date: "2017",
				color: "from-emerald-400 to-teal-600",
				photos: [
					{ src: Interact1, caption: "Carrying the Interact Club banner at the Walk of Fame 2017" },
					{ src: Interact3, caption: "Walking with fellow Interactors at the Walk of Fame 2017" },
					{ src: Interact4, caption: "Holding the Interact Club banner at the Walk of Fame 2017" },
				],
			},
			{
				icon: faHandHoldingHeart,
				activity: true,
				title: "Participant - Interact Club Installation Ceremony",
				subtitle: "Actively participated in the installation ceremony of the Interact Club of St. Sylvester's College",
				date: "2017",
				color: "from-purple-400 to-pink-600",
				photos: [
					{ src: Interact2, caption: "At the Interact Club installation ceremony" },
				],
			},
		],
		2016: [
			{
				icon: faDharmachakra,
				activity: true,
				title: "Participant - Wesak Buddhist Perahera",
				subtitle: "Actively participated in the Buddhist Perahera conducted by St. Sylvester's College to celebrate Wesak",
				date: "2016",
				color: "from-orange-400 to-red-500",
				photos: [
					{ src: Sil1, caption: "Taking part in the college Wesak Perahera" },
					{ src: Sil2, caption: "Carrying Buddhist flags with fellow students at the Wesak Perahera" },
					{ src: Sil3, caption: "Buddhist flags decorating the college for Wesak" },
				],
			},
			{
				icon: faUserShield,
				title: "Member - Junior Prefects' Guild",
				subtitle: "Served as a member of the Junior Prefects' Guild of St. Sylvester's College, Kandy, contributing to student leadership and school responsibilities",
				date: "2016",
				color: "from-blue-400 to-indigo-600",
			},
		],
		2013: [
			{
				icon: faStar,
				title: "Gold Star Award - Cub Scouts",
				subtitle: "Achieved the Gold Star, the highest award presented to Cub Scouts, for commitment, discipline, leadership and active participation in scouting activities",
				date: "2013",
				color: "from-amber-400 to-yellow-600",
			},
		],
		2012: [
			{
				icon: faUserShield,
				title: "Primary Prefect - St. Sylvester's College",
				subtitle: "Selected as a Primary Prefect of St. Sylvester's College, Kandy, demonstrating leadership, responsibility and discipline",
				date: "2012",
				color: "from-blue-400 to-indigo-600",
			},
		],
	};

	// Flatten into one array, newest year first, then split into the two lists
	const allEntries = Object.entries(achievementsByYear)
		.sort(([a], [b]) => parseInt(b) - parseInt(a))
		.flatMap(([year, entries]) =>
			entries.map((entry) => ({ ...entry, year }))
		);
	const achievements = allEntries.filter((entry) => !entry.activity);
	const activities = allEntries.filter((entry) => entry.activity);

	return (
		<Wrapper>
			<section className="grid gap-8 md:gap-12">
				{" "}
				{/* Header */}
				<motion.div
					className="text-center space-y-2"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}>
					<h1 className="text-3xl md:text-4xl font-bold tracking-tighter">
						Education
					</h1>
					<p className="text-muted-foreground max-w-[800px] mx-auto">
						Get to know more about my educational background.
					</p>
				</motion.div>
				{/* Education - full width */}
				<motion.div
					className="px-5"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}>
					<div className="gap-4 mb-6 flex items-stretch md:h-[300px] xl:h-[400px]">
						<div className="flex-[1] transition-all duration-300 ease-in-out hover:flex-[3] group">
							<Image
								src={Me5}
								width={400}
								height={225}
								alt="Ravindu"
								className="rounded-lg w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300 ease-in-out"
							/>
						</div>
						<div className="flex-[1] transition-all duration-300 ease-in-out hover:flex-[3] group">
							<Image
								src={Me4}
								width={400}
								height={225}
								alt="Ravindu"
								className="rounded-lg w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300 ease-in-out"
							/>
						</div>
						<div className="flex-[1] transition-all duration-300 ease-in-out hover:flex-[3] group">
							<Image
								src={Me6}
								width={400}
								height={225}
								alt="Ravindu"
								className="rounded-lg w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300 ease-in-out"
							/>
						</div>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
						{educationHistory.map((edu, index) => (
							<div
								key={index}
								className="border-l-2 border-gray-300 pl-4">
								<div className="font-medium text-sm text-gray-500 mb-1">
									{edu.period}
								</div>
								<h2 className="font-semibold text-xl">
									{edu.institution}
								</h2>
								<h3 className="text-md font-normal mb-2">
									{edu.subtitle}
								</h3>
								<p className="text-gray-600 text-justify title text-base">
									{edu.description}
								</p>
							</div>
						))}
					</div>
					{/* HDIT modules, full width under the education entries */}
					<div className="mt-8 rounded-2xl border border-white/30 bg-white/20 backdrop-blur-md p-5 md:p-6 shadow-lg">
						<h3 className="font-semibold text-lg">
							HDIT Modules - SLIIT City Uni
						</h3>
						<p className="text-sm text-gray-500 mb-4">
							Modules I completed in the Higher Diploma in Information Technology.
						</p>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							{hditModules.map((group) => (
								<div key={group.year}>
									<h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">
										{group.year}
									</h4>
									<ul className="flex flex-wrap gap-2">
										{group.modules.map((module) => (
											<li
												key={module}
												className="rounded-full border border-gray-300/60 px-3 py-1 text-sm">
												{module}
											</li>
										))}
									</ul>
								</div>
							))}
						</div>
					</div>
				</motion.div>
				{/* Achievements - full width */}
				<motion.div
					className="px-5"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}>
					<h2 className="font-semibold text-xl">Achievements</h2>
					<p className="text-md font-normal mb-3 md:mb-6">
						Some of my achievements during my study.
					</p>
					<TimelineList
						items={achievements}
						onPhotoClick={openLightbox}
					/>
				</motion.div>
				{/* Extra-Curricular Activities - full width */}
				<motion.div
					className="px-5"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}>
					<h2 className="font-semibold text-xl">
						Extra-Curricular Activities
					</h2>
					<p className="text-md font-normal mb-3 md:mb-6">
						Sports, clubs and events I took part in beyond my studies.
					</p>
					<TimelineList
						items={activities}
						onPhotoClick={openLightbox}
					/>
				</motion.div>
			</section>

			{/* Photo lightbox (portalled to body so it covers the whole viewport) */}
			{typeof document !== "undefined" &&
				createPortal(
					<AnimatePresence>
						{activePhoto && (
							<motion.div
								className="theme-fixed fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
								onClick={closeLightbox}
								role="dialog"
								aria-modal="true"
								aria-label={activePhoto.caption}>
								<button
									type="button"
									onClick={closeLightbox}
									className="absolute top-4 right-4 text-white p-2"
									aria-label="Close photo">
									<FontAwesomeIcon
										icon={faXmark}
										className="h-6 w-6"
									/>
								</button>
								{hasMultiple && (
									<>
										<button
											type="button"
											onClick={(e) => {
												e.stopPropagation();
												step(-1);
											}}
											className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/25"
											aria-label="Previous photo">
											<FontAwesomeIcon
												icon={faChevronLeft}
												className="h-5 w-5"
											/>
										</button>
										<button
											type="button"
											onClick={(e) => {
												e.stopPropagation();
												step(1);
											}}
											className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/25"
											aria-label="Next photo">
											<FontAwesomeIcon
												icon={faChevronRight}
												className="h-5 w-5"
											/>
										</button>
									</>
								)}
								<motion.figure
									className="max-w-4xl w-full"
									initial={{ scale: 0.95 }}
									animate={{ scale: 1 }}
									exit={{ scale: 0.95 }}
									onClick={(e) => e.stopPropagation()}>
									<Image
										src={activePhoto.src}
										alt={activePhoto.caption}
										placeholder="blur"
										sizes="(max-width: 896px) 100vw, 896px"
										className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
									/>
									<figcaption className="text-white text-center mt-3">
										{activePhoto.caption}
										{hasMultiple && (
											<span className="block text-sm text-white/60 mt-1">
												{lightbox.index + 1} / {lightbox.photos.length}
											</span>
										)}
									</figcaption>
								</motion.figure>
							</motion.div>
						)}
					</AnimatePresence>,
					document.body,
				)}
		</Wrapper>
	);
}
