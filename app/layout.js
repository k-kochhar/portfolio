import { Inter } from "next/font/google";
import "./globals.css";
import { siteUrl } from "./site";

const inter = Inter({ subsets: ["latin"] });

const description =
	"Kshitij Kochhar is a software engineer at AWS working on cloud infrastructure, co-founder of Equivly, and an 11x hackathon winner. Based in Seattle, WA.";

export const metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: "Kshitij Kochhar",
		template: "%s · Kshitij Kochhar",
	},
	description,
	alternates: { canonical: "/" },
	openGraph: {
		type: "website",
		url: "/",
		siteName: "Kshitij Kochhar",
		title: "Kshitij Kochhar",
		description,
		locale: "en_US",
		images: [
			{
				url: "/headshot.jpg",
				alt: "Kshitij Kochhar",
			},
		],
	},
	twitter: {
		card: "summary",
		title: "Kshitij Kochhar",
		description,
		images: ["/headshot.jpg"],
	},
};

export const viewport = {
	themeColor: "#000000",
};

export default function RootLayout({ children }) {
	return (
		<html lang="en">
			<body className={`${inter.className} bg-black`}>{children}</body>
		</html>
	);
}
