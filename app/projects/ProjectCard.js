"use client";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Link from "next/link";
import { useState } from "react";
import Thumbnail from "../components/Thumbnail";

const linkTypes = [
	{ key: "demo_link", icon: "fas fa-external-link-alt", label: "Live Demo" },
	{ key: "project_link", icon: "fas fa-external-link-alt", label: "View Project" },
	{ key: "devpost_link", icon: "fas fa-code", label: "Devpost" },
	{ key: "repo_link", icon: "fab fa-github", label: "View Repository" },
];

export default function ProjectCard({ data }) {
	const [isExpanded, setIsExpanded] = useState(false);
	const links = linkTypes.filter((type) => data[type.key]);
	// On phones the year is dropped from the card label so it stays on one line;
	// the full award (with year) shows when the card is opened.
	const [, awardLabel, awardYear] =
		(data.award_short || data.award || "").match(/^(.*?)( \d{4})?$/) || [];

	return (
		<div className="text-white w-full sm:w-[448px] min-h-[90px] shadow-2xl rounded-lg transition-all p-2 pr-4 duration-300 ease-in-out border border-neutral-800 hover:border-white">
			{/* Static content */}
			<button
				type="button"
				className="flex w-full items-center text-left overflow-hidden cursor-pointer min-h-[80px]"
				onClick={() => setIsExpanded(!isExpanded)}
				aria-expanded={isExpanded}
			>
				<Thumbnail src={data.image} title={data.title} />
				<div className="pl-3 sm:pl-4 p-1 flex-1 min-w-0">
					<h2 className="text-base sm:text-lg text-white font-bold leading-snug">{data.title}</h2>
					<p className="text-sm sm:text-md text-[#acb4b7] truncate">{data.short}</p>
					{data.award ? (
						<p className="text-xs sm:text-sm text-neutral-300 mt-1 line-clamp-2">
							<i className="fas fa-trophy mr-1.5 text-neutral-400" aria-hidden="true"></i>
							{awardLabel}
							{awardYear && <span className="hidden sm:inline">{awardYear}</span>}
						</p>
					) : (
						data.event && (
							<p className="text-xs sm:text-sm text-neutral-500 mt-1 truncate">
								{data.event}
							</p>
						)
					)}
				</div>
			</button>

			{/* Expanded content */}
			<div
				className={`transition-all duration-500 ease-in-out overflow-hidden ${
					isExpanded ? "max-h-[800px] opacity-100 mt-4" : "max-h-0 opacity-0"
				}`}
			>
				{isExpanded && (
					<div className="p-4">
						{data.award && <p className="text-sm font-bold">{data.award}</p>}
						<p className="mt-2">{data.description}</p>
						{data.technologies && (
							<>
								<h3 className="text-xl font-semibold mt-2">
									Notable Technologies:
								</h3>
								<ul className="list-disc list-inside">
									{data.technologies.map((technology) => (
										<li key={technology}>{technology}</li>
									))}
								</ul>
							</>
						)}
						{links.length > 0 && (
							<div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-end sm:justify-between gap-2 mt-4">
								{links.map((type) => (
									<Link
										key={type.key}
										href={data[type.key]}
										target="_blank"
										rel="noopener noreferrer"
										className="hover:text-gray-400"
									>
										<i className={type.icon}></i> {type.label}
									</Link>
								))}
							</div>
						)}
					</div>
				)}
			</div>
		</div>
	);
}
