import "@fortawesome/fontawesome-free/css/all.min.css";
import ExpCard from "./ExpCard";
import Breadcrumb from "../components/Breadcrumb";

export const metadata = {
	title: "experience",
	description:
		"Kshitij Kochhar's experience: Software Development Engineer at AWS, previously co-founder and CTO of Equivly, plus earlier work at Engauge and CTFGuide. B.S. Computer Science, University of Maryland.",
	alternates: { canonical: "/experience" },
	openGraph: { url: "/experience" },
};

const experience_data = [
	{
		data: {
			id: "aws-sde",
			title: "Software Development Engineer",
			short: "Amazon Web Services",
			dates: "2026 – Present",
			image: "/aws.png",
			description: "Working on EC2 infrastructure and capacity management.",
		},
	},
	{
		data: {
			id: "equivly",
			title: "Co-Founder & CTO",
			short: "Equivly",
			dates: "2026",
			image: "/equivly.png",
			description:
				"Built a platform to simplify college credit transfers and course equivalencies.",
			project_link: "https://www.equivly.com",
		},
	},
	{
		data: {
			id: "aws-intern",
			title: "Software Development Engineer Intern",
			short: "Amazon Web Services",
			dates: "2025",
			image: "/aws.png",
		},
	},
	{
		data: {
			id: "engauge",
			title: "Co-Founder & Software Engineer",
			short: "Engauge",
			dates: "2024 – 2025",
			image: "/engauge-tile.png",
			description:
				"A platform that analyzes lecture interactions to show instructors engagement trends and where students get confused.",
			contribution:
				"Built the engagement data pipeline, NLP summaries, and clustering to surface where students get confused. Also fine-tuned LLMs and added RAG.",
			technologies: ["Next.js", "PostgreSQL", "Supabase", "Gemini"],
			project_link: "https://engauge.live",
		},
	},
	{
		data: {
			id: "ctfguide",
			title: "Founding Engineer",
			short: "CTFGuide",
			dates: "2023 – 2025",
			image: "/ctfguide-tile.png",
			description:
				"A cybersecurity education startup for independent learners, with AI grading for classrooms.",
			contribution:
				"Built customizable user profiles, the commenting system, and other social features.",
			technologies: ["Next.js", "Express.js", "PostgreSQL", "Firebase"],
			project_link: "https://ctfguide.com",
			repo_link: "https://github.com/ctfguide-tech",
		},
	},
];

export default function Page() {
	return (
		<main className="bg-black text-[#acb4b7] min-h-screen flex items-center flex-col">
			<div className="max-w-3xl w-full sm:w-auto">
				<Breadcrumb current="/experience" />
				<h1 className="text-3xl text-white font-semibold pl-4 pb-10">experience</h1>
				<div className="flex flex-col gap-4 px-4">
					{experience_data.map((item) => {
						return <ExpCard key={item.data.id} data={item.data} />;
					})}
				</div>

				<h2 className="text-xl text-white font-semibold pl-4 pt-16 pb-6">education</h2>
				<div className="px-4">
					<div className="w-full sm:w-[512px] rounded-lg border border-neutral-800 px-4 py-3">
						<p className="text-base text-white font-bold">
							University of Maryland, College Park
						</p>
						<p className="text-sm text-[#acb4b7]">B.S. Computer Science</p>
						<p className="text-xs sm:text-sm text-neutral-500 mt-1">December 2025</p>
					</div>
				</div>
				<div className={"h-24"} />
			</div>
		</main>
	);
}
