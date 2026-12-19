import "@fortawesome/fontawesome-free/css/all.min.css";
import ProjectCard from "./ProjectCard";
import Link from "next/link";

export const metadata = {
	title: "projects",
	description:
		"Projects by Kshitij Kochhar, mostly built at hackathons: SixthSense, Equivly, Salient Labs, OpenSwarm, FirstWave, SafeCall, Focus Flow and more.",
	alternates: { canonical: "/projects" },
	openGraph: { url: "/projects" },
};

const project_data = [
	{
		data: {
			id: "sixthsense",
			title: "SixthSense",
			image: "/SixthSense.png",
			award: "First Place Overall, HackPrinceton 2025",
			award_short: "1st Overall · HackPrinceton 2025",
			description: "Turns what Meta glasses see into touch, for people with visual impairments. YOLOv8 detects objects, each object gets its own vibration pattern on a glove, and servos on a gauntlet guide your hand toward where it is.",
			short: "Haptic object detection",
			technologies: ["Next.js", "Python", "YOLOv8", "Arduino"],
			devpost_link: "https://devpost.com/software/sixthsense-xuw41r",
			repo_link: "https://github.com/k-kochhar/SixthSense",
		},
	},
	{
		data: {
			id: "equivly",
			title: "Equivly",
			image: "/equivly.png",
			description:
				"A platform to simplify college credit transfers and course equivalencies. I co-founded it and led engineering as CTO.",
			short: "Credit transfer platform",
			project_link: "https://www.equivly.com",
		},
	},
	{
		data: {
			id: "salient",
			title: "Salient Labs",
			image: "/salient.png",
			award: "Best Use of Open Source Models (Baseten), Cal Hacks 12.0",
			award_short: "Baseten Prize · Cal Hacks 12.0",
			description: "Video compression that follows where people actually look. A saliency model predicts the focal points in each frame, a GPU shader keeps those regions sharp and downsamples the rest, and the client scales it back up on playback.",
			short: "Smarter video compression",
			technologies: ["Next.js", "FastAPI", "PyTorch", "OpenGL", "FFmpeg", "Baseten"],
			devpost_link: "https://devpost.com/software/salient-9ohv4q",
			repo_link: "https://github.com/k-kochhar/Salient",
		},
	},
	{
		data: {
			id: "openswarm",
			title: "OpenSwarm",
			image: "/openswarm.jpg",
			event: "TreeHacks 2026",
			description: "A framework for centralized swarm orchestration. A \"queen\" watches the world from overhead, breaks plain-language commands into tasks with an LLM, and directs simple worker robots. The same code drives simulated and physical bots.",
			short: "Robot swarm orchestration",
			technologies: ["Python", "PyTorch", "OpenCV", "ESP32", "Modal", "Claude / GPT / Gemini"],
			devpost_link: "https://devpost.com/software/openswarm",
			repo_link: "https://github.com/k-kochhar/OpenSwarm",
		},
	},
	{
		data: {
			id: "firstwave",
			title: "FirstWave",
			image: "/firstwave.png",
			award: "Security & Privacy Track winner, HackNYU 2025",
			award_short: "1st, Security Track · HackNYU 2025",
			description:
				"Trains employees to spot social engineering attacks through AI-powered simulations.",
			short: "Social engineering training",
			technologies: ["Next.js", "Express.js", "GPT-4o", "Puppeteer", "MongoDB"],
			devpost_link: "https://devpost.com/software/firstwave-5wbld1",
			repo_link: "https://github.com/Laphatize/firstwave",
		},
	},
	{
		data: {
			id: "safecall",
			title: "SafeCall",
			image: "/SafeCall.png",
			award: "Safety & Emergency Category winner, HenHacks 2025",
			award_short: "1st, Safety Track · HenHacks 2025",
			description: "A realistic AI phone call for when you need an excuse to leave an unsafe situation, or a discreet way to ask for help. Calls are logged with time, severity and last known location.",
			short: "AI safety call system",
			technologies: ["Next.js", "FastAPI", "Twilio", "OpenAI", "MongoDB"],
			demo_link: "https://safecall.vercel.app/",
			devpost_link: "https://devpost.com/software/safecall",
			repo_link: "https://github.com/k-kochhar/SafeCall",
		},
	},
	{
		data: {
			id: "focusflow",
			title: "Focus Flow",
			image: "/focusflow.png",
			award: "First Overall, hackUMBC 2025",
			award_short: "1st Overall · hackUMBC 2025",
			description: "Measures focus from brain activity. A Muse EEG headband streams into a model that classifies focused vs. distracted in real time, alerts you when you drift, and tracks patterns over time on a dashboard.",
			short: "EEG focus tracking",
			technologies: ["Next.js", "FastAPI", "PyTorch", "scikit-learn", "WebSockets"],
			devpost_link: "https://devpost.com/software/focus-flow-y63tzm",
			repo_link: "https://github.com/ritesh3280/hackUMBC25",
		},
	},
	{
		data: {
			id: "hopquest",
			title: "HopQuest",
			image: "/hopquest.png",
			award: "3rd Place, Gaming Track, HopHacks 2025",
			award_short: "3rd, Gaming Track · HopHacks 2025",
			description:
				"An NFC scavenger hunt. Players follow clues to physical NFC tags and claim them in order, while organizers manage the game from an admin dashboard. Progress syncs live.",
			short: "NFC scavenger hunt",
			technologies: ["Next.js", "SpacetimeDB", "Rust", "NFC"],
			repo_link: "https://github.com/k-kochhar/HopHacks",
		},
	},
	{
		data: {
			id: "dinolearn",
			title: "DinoLearn",
			image: "/dinolearn.png",
			event: "Bitcamp 2025",
			description: "Turns any topic into a 14-day roadmap of short AI-generated lessons and quizzes. Designed with ADHD learners in mind: small lessons, quick feedback, streaks, and a few dinosaurs.",
			short: "Bite-sized learning",
			technologies: ["React Native (Expo)", "FastAPI", "MongoDB", "Gemini", "OpenAI"],
			devpost_link: "https://devpost.com/software/dinolearn",
			repo_link: "https://github.com/k-kochhar/DinoLearn",
		},
	},
	{
		data: {
			id: "hireflow",
			title: "HireFlow",
			image: "/HireFlow.png",
			award: "Best Use of Terraform, HoyaHacks 2025",
			award_short: "Best Terraform · HoyaHacks 2025",
			description:
				"Automates the early stages of hiring: resume review, NLP-powered screening calls, and consistent candidate scores.",
			short: "AI recruitment platform",
			technologies: ["React", "Next.js", "Flask", "MongoDB", "Terraform"],
			devpost_link: "https://devpost.com/software/hireflow",
			repo_link: "https://github.com/k-kochhar/HireFlow",
		},
	},
	{
		data: {
			id: "sera",
			title: "Sera",
			image: "/Sera.png",
			award: "Best DEI Hack, PennApps 2024",
			award_short: "Best DEI Hack · PennApps 2024",
			description:
				"A finance app with personalized guidance, OCR receipt scanning, transaction tracking and budgeting.",
			short: "AI financial manager",
			technologies: ["Tune AI", "Roboflow OCR", "Cerebras AI"],
			devpost_link: "https://devpost.com/software/sera-2svk5u",
			repo_link: "https://github.com/sera-financial",
		},
	},
	{
		data: {
			id: "medtap",
			title: "MedTap",
			image: "/MedTap.png",
			award: "2nd Place, Patient Safety Track, HopHacks 2024",
			award_short: "2nd, Patient Safety · HopHacks 2024",
			description:
				"Lets first responders pull up a patient's critical medical info by tapping an NFC tag.",
			short: "NFC emergency medical info",
			technologies: ["Next.js", "MongoDB", "Auth0"],
			devpost_link: "https://devpost.com/software/medtap",
			repo_link: "https://github.com/Med-Tap",
		},
	},
	{
		data: {
			id: "nukenester",
			title: "Nuke Nester",
			image: "/NukeNester2.png",
			award: "Best Sustainability Hack, Bitcamp 2024",
			award_short: "Best Sustainability · Bitcamp 2024",
			description:
				"Helps companies manage nuclear waste disposal safely and sustainably.",
			short: "Nuclear waste management",
			technologies: ["Next.js", "MongoDB", "Express"],
			devpost_link: "https://devpost.com/software/nuke-nester",
			repo_link: "https://github.com/NukeNester",
		},
	},
	{
		data: {
			id: "pigeonpost",
			title: "PigeonPost",
			image: "/PigeonPost.png",
			event: "HackPrinceton",
			description:
				"Live lecture transcription with contextual Q&A, so students can ask questions about what was just covered.",
			short: "RAG based education tool",
			technologies: ["Next.js", "Qdrant", "Flask"],
			project_link: "https://dorahacks.io/buidl/19412",
			repo_link: "https://github.com/Pigeon-Post",
		},
	},
	{
		data: {
			id: "dear",
			title: "Dear",
			image: "/dear.png",
			event: "Cal Hacks",
			description:
				"A voice agent that offers familiar, personalized conversations to support people with Alzheimer's.",
			short: "Voice agent for Alzheimer's",
			technologies: ["Cartesia", "Vapi", "Flask"],
			devpost_link: "https://devpost.com/software/dear",
			repo_link: "https://github.com/Dear-CalHacks",
		},
	},
	{
		data: {
			id: "traveltracker",
			title: "Travel Tracker",
			image: "/TravelTracker_Logo.png",
			description:
				"Maps mentions of places on Reddit in real time. Uses NLP to pull out locations, geocodes them, and pushes live updates over Socket.io.",
			short: "Travel mention tracker",
			technologies: ["Flask", "Socket.io", "OpenCage Geocoder"],
			demo_link: "https://traveltracker.kshitijkochhar.com/",
			repo_link: "https://github.com/k-kochhar/TravelTracker",
		},
	},
];

const archive_data = [
	{
		data: {
			id: "weathersms",
			title: "Weather SMS",
			image: "/Cloud.jpeg",
			description:
				"Texts the weather to your phone. A CloudWatch schedule triggers a Lambda function that sends it.",
			short: "SMS weather delivery",
			technologies: ["AWS CloudWatch", "AWS Lambda", "SMTP"],
			repo_link: "https://github.com/k-kochhar/Weather-SMS",
		},
	},
	{
		data: {
			id: "amazonscraper",
			title: "Amazon Web Scraper",
			image: "/amazon-logo.webp",
			description:
				"A small Beautiful Soup scraper that pulls product info from Amazon.",
			short: "Product web scraper",
			technologies: ["Python", "Beautiful Soup"],
			repo_link: "https://github.com/k-kochhar/Amazon-Products-Info",
		},
	},
];

export default function Page() {
	return (
		<main className="bg-black text-[#acb4b7] min-h-screen flex justify-center items-center flex-col">
			<div className="max-w-3xl w-full sm:w-auto">
				<div className="h-24"></div>
				<div className="flex justify-center gap-2 mb-10">
					<Link href="/" passHref>
						<button className="hover:bg-neutral-700 font-semi py-0.5 px-1 rounded">
							home
						</button>
					</Link>
					<p className="py-0.5"> / </p>
					<Link href="/projects" passHref>
						<button className="hover:bg-neutral-700 font-semi py-0.5 px-1 rounded">
							projects
						</button>
					</Link>
					<p className="py-0.5"> / </p>

					<Link href="/experience" passHref>
						<button className="hover:bg-neutral-700 font-semi py-0.5 px-1 rounded">
							experience
						</button>
					</Link>
				</div>
				<h1 className="text-3xl text-white font-semibold pl-4 pb-10">
					projects
				</h1>
				<div className="flex flex-col gap-4 px-4">
					{project_data.map((project) => {
						return <ProjectCard key={project.data.id} data={project.data} />;
					})}
				</div>

				<h2 className="text-xl text-white font-semibold pl-4 pt-16 pb-2">
					archive
				</h2>
				<p className="text-sm pl-4 pb-6">early stuff from when I was starting out.</p>
				<div className="flex flex-col gap-4 px-4">
					{archive_data.map((project) => {
						return <ProjectCard key={project.data.id} data={project.data} />;
					})}
				</div>
				<div className={"h-24"} />
			</div>
		</main>
	);
}
