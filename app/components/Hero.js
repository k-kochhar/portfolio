import Link from "next/link";
import Image from "next/image";

// Font Awesome has no Devpost icon, so this is a small inline hexagon mark
// sized and colored to match the other icons.
function DevpostIcon() {
	return (
		<svg
			viewBox="0 0 32 32"
			className="w-[30px] h-[30px] fill-current"
			aria-hidden="true"
		>
			<path d="M9 2 0 16l9 14h14l9-14-9-14H9Zm1.3 7.4h5.2c4.2 0 7 2.7 7 6.6s-2.8 6.6-7 6.6h-5.2V9.4Zm3.3 2.9v7.4h1.8c2.3 0 3.8-1.5 3.8-3.7s-1.5-3.7-3.8-3.7h-1.8Z" />
		</svg>
	);
}

export function Hero() {
	const icons = [
		{ name: "fab fa-github", label: "GitHub", link: "https://github.com/k-kochhar" },
		{ name: "fab fa-linkedin", label: "LinkedIn", link: "https://www.linkedin.com/in/kkochhar04/" },
		{ name: "devpost", label: "Devpost", link: "https://devpost.com/kkochhar2004" },
		{ name: "fas fa-envelope", label: "Email", link: "mailto:kkochhar@terpmail.com" },
	];

	return (
		<div className="min-h-screen flex items-center justify-center bg-black py-10">
			<div className="flex flex-wrap gap-x-5">
				<div className="lg:block rounded-lg flex mx-auto my-auto justify-center">
					<Image
						src="/headshot.jpg"
						alt="Kshitij Kochhar"
						width={300}
						height={300}
						priority
						className="rounded-xl w-[200px] sm:w-[300px]"
					/>
				</div>
				<div className="px-10 flex flex-col text-wrap pt-6 sm:pt-0">
					<h1 className="font-extrabold text-4xl sm:text-6xl mb-2 text-white">
						Kshitij Kochhar
					</h1>
					<h2 className="text-xl sm:text-3xl font-semibold mb-2">
						software engineer @ aws
					</h2>
					<h2 className="text-md sm:text-xl font-semi mb-2 text-white">
						11x hackathon winner
					</h2>
					<p className="text-sm sm:text-md lg:w-96 sm:w-full mr-auto">
						i like building things. currently working on cloud infrastructure
						at aws and occasionally building projects of my own.
					</p>
					<p className="text-sm sm:text-md mt-2">
						<i className="fas fa-location-dot mr-2" aria-hidden="true"></i>
						seattle, wa
					</p>

					<div className="flex justify-between mt-auto flex-wrap text-white pt-4">
						<div>
							<div className="flex gap-x-4 my-auto sm:justify-start">
								<Link href="/projects" passHref>
									<button className=" hover:bg-neutral-700 font-semi px-3 py-1 rounded border border-white">
										Projects
									</button>
								</Link>
								<Link href="/experience" passHref>
									<button className=" hover:bg-neutral-700 font-semi px-3 py-1 rounded border border-white">
										Experience
									</button>
								</Link>
							</div>
						</div>
						<div className="flex gap-x-8 py-auto mt-10 sm:mt-0 w-full sm:w-auto justify-center sm:justify-start self-end items-center">
							{icons.map((icon) => (
								<Link
									key={icon.name}
									href={icon.link}
									aria-label={icon.label}
									title={icon.label}
									className="hover:text-gray-500"
									{...(icon.link.startsWith("http") && {
										target: "_blank",
										rel: "noopener noreferrer",
									})}
								>
									{icon.name === "devpost" ? (
										<DevpostIcon />
									) : (
										<i className={`${icon.name} text-3xl cursor-pointer`}></i>
									)}
								</Link>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
