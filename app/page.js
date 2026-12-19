import { Hero } from "./components/Hero";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { NavBar } from "./components/NavBar";
import { siteUrl } from "./site";

// Only facts that are stated on the site itself go in here.
const personJsonLd = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: "Kshitij Kochhar",
	url: siteUrl,
	image: `${siteUrl}/headshot.jpg`,
	jobTitle: "Software Development Engineer",
	worksFor: {
		"@type": "Organization",
		name: "Amazon Web Services",
		url: "https://aws.amazon.com",
	},
	alumniOf: {
		"@type": "CollegeOrUniversity",
		name: "University of Maryland, College Park",
	},
	address: {
		"@type": "PostalAddress",
		addressLocality: "Seattle",
		addressRegion: "WA",
		addressCountry: "US",
	},
	sameAs: [
		"https://github.com/k-kochhar",
		"https://www.linkedin.com/in/kkochhar04/",
		"https://devpost.com/kkochhar2004",
	],
};

export default function Home() {
	return (
		<main className="bg-black text-[#acb4b7] min-h-screen">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
			/>
			<NavBar />
			<Hero />
		</main>
	);
}
