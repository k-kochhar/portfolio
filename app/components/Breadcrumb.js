import Link from "next/link";

const pages = [
	{ name: "home", href: "/" },
	{ name: "projects", href: "/projects" },
	{ name: "experience", href: "/experience" },
];

// Shared top nav for the inner pages; the current page is shown in white.
export default function Breadcrumb({ current }) {
	return (
		<nav className="flex justify-center items-center gap-1 pt-10 mb-8">
			{pages.map((page, index) => (
				<span key={page.href} className="flex items-center gap-1">
					{index > 0 && <span aria-hidden="true">/</span>}
					<Link
						href={page.href}
						aria-current={page.href === current ? "page" : undefined}
						className={`hover:bg-neutral-700 rounded px-2 py-2 ${
							page.href === current ? "text-white" : ""
						}`}
					>
						{page.name}
					</Link>
				</span>
			))}
		</nav>
	);
}
