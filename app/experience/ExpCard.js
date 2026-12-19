"use client";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Link from "next/link";
import { useState } from "react";
import Thumbnail from "../components/Thumbnail";

export default function ExpCard({ data }) {
	const [isExpanded, setIsExpanded] = useState(false);
	const hasDetails = Boolean(
		data.description || data.contribution || data.technologies || data.project_link || data.repo_link
	);

	return (
		<div
			className={`text-white w-full sm:w-[512px] shadow-2xl rounded-lg transition-all p-2 pr-4 duration-300 ease-in-out border border-neutral-800 ${
				hasDetails ? "hover:border-white" : ""
			}`}
		>
			{/* Static content */}
			<button
				type="button"
				className={`flex w-full items-center text-left overflow-hidden min-h-[80px] ${
					hasDetails ? "cursor-pointer" : "cursor-default"
				}`}
				onClick={() => hasDetails && setIsExpanded(!isExpanded)}
				aria-expanded={hasDetails ? isExpanded : undefined}
				disabled={!hasDetails}
			>
				<Thumbnail src={data.image} title={data.short} />
				<div className="pl-3 sm:pl-4 p-1 flex-1 min-w-0">
					<h2 className="text-base text-white font-bold leading-snug">{data.title}</h2>
					<p className="text-sm text-[#acb4b7] truncate">{data.short}</p>
					{data.dates && (
						<p className="text-xs sm:text-sm text-neutral-500 mt-1">{data.dates}</p>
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
					<div className="px-2 pt-3 pb-2 text-sm sm:text-base text-[#d4d4d4]">
						{data.description && <p>{data.description}</p>}
						{data.contribution && <p className="mt-2">{data.contribution}</p>}
						{data.technologies && (
							<p className="mt-3 text-xs sm:text-sm text-neutral-500">
								{data.technologies.join(" · ")}
							</p>
						)}
						{(data.project_link || data.repo_link) && (
							<div className="flex flex-wrap gap-x-5 gap-y-2 mt-3 text-sm text-[#acb4b7]">
								{data.project_link && (
									<Link
										href={data.project_link}
										target="_blank"
										rel="noopener noreferrer"
										className="hover:text-gray-400 py-1"
									>
										<i className="fas fa-external-link-alt mr-1.5"></i>website
									</Link>
								)}
								{data.repo_link && (
									<Link
										href={data.repo_link}
										target="_blank"
										rel="noopener noreferrer"
										className="hover:text-gray-400 py-1"
									>
										<i className="fab fa-github mr-1.5"></i>github
									</Link>
								)}
							</div>
						)}
					</div>
				)}
			</div>
		</div>
	);
}
