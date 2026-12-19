"use client";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Link from "next/link";
import { useState } from "react";
import Thumbnail from "../components/Thumbnail";

const linkTypes = [
	{ key: "demo_link", icon: "fas fa-external-link-alt", label: "live demo" },
	{ key: "project_link", icon: "fas fa-external-link-alt", label: "website" },
	{ key: "devpost_link", icon: "fas fa-code", label: "devpost" },
	{ key: "repo_link", icon: "fab fa-github", label: "github" },
];

// On phones the trailing year is dropped from the one-line label so it never
// wraps; the full award (with year) shows when the card is opened.
function splitYear(text) {
	const [, label, year] = (text || "").match(/^(.*?)( \d{4})?$/) || [];
	return { label, year };
}

export default function ProjectCard({ data }) {
	const [isExpanded, setIsExpanded] = useState(false);
	const links = linkTypes.filter((type) => data[type.key]);
	const tag = splitYear(data.award_short || data.award || data.event);

	return (
		<div className="text-white w-full sm:w-[512px] shadow-2xl rounded-lg transition-all p-2 pr-4 duration-300 ease-in-out border border-neutral-800 hover:border-white">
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
					<p className="text-sm text-[#acb4b7] truncate">{data.short}</p>
					{tag.label && (
						<p
							className={`text-xs sm:text-sm mt-1 truncate ${
								data.award ? "text-neutral-300" : "text-neutral-500"
							}`}
						>
							{data.award && (
								<i className="fas fa-trophy mr-1.5 text-neutral-400" aria-hidden="true"></i>
							)}
							{tag.label}
							{tag.year && <span className="hidden sm:inline">{tag.year}</span>}
						</p>
					)}
				</div>
			</button>

			{/* Expanded content */}
			<div
				className={`transition-all duration-500 ease-in-out overflow-hidden ${
					isExpanded ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
				}`}
			>
				{isExpanded && (
					<div className="px-2 pt-3 pb-2 text-sm sm:text-base">
						{data.award && (
							<p className="text-xs sm:text-sm text-neutral-500 mb-2">{data.award}</p>
						)}
						<p className="text-[#d4d4d4]">{data.description}</p>
						{data.technologies && (
							<p className="mt-3 text-xs sm:text-sm text-neutral-500">
								{data.technologies.join(" · ")}
							</p>
						)}
						{links.length > 0 && (
							<div className="flex flex-wrap gap-x-5 gap-y-2 mt-3 text-sm">
								{links.map((type) => (
									<Link
										key={type.key}
										href={data[type.key]}
										target="_blank"
										rel="noopener noreferrer"
										className="hover:text-gray-400 py-1"
									>
										<i className={`${type.icon} mr-1.5`}></i>
										{type.label}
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
