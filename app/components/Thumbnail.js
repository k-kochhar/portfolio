import Image from "next/image";

// Card thumbnail. Entries without an image get a plain lettered tile so the
// list keeps its rhythm without inventing artwork.
export default function Thumbnail({ src, title }) {
	if (!src) {
		return (
			<div
				className="w-32 min-h-[80px] self-stretch shrink-0 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-3xl font-bold text-neutral-500"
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
			width={96}
			height={60}
			className="object-cover rounded-lg w-32 h-18 shrink-0 self-start"
		/>
	);
}
