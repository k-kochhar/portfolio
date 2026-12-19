import Image from "next/image";

// Card thumbnail: a fixed 16:10 tile, smaller on phones so the text has room.
// Entries without an image get a plain lettered tile instead of invented art.
const box = "w-24 h-[60px] sm:w-32 sm:h-20 shrink-0 rounded-lg";

export default function Thumbnail({ src, title }) {
	if (!src) {
		return (
			<div
				className={`${box} bg-neutral-900 border border-neutral-800 flex items-center justify-center text-2xl font-bold text-neutral-500`}
				aria-hidden="true"
			>
				{title.charAt(0)}
			</div>
		);
	}
	return (
		<Image
			src={src}
			alt={`${title} thumbnail`}
			width={128}
			height={80}
			className={`${box} object-cover`}
		/>
	);
}
