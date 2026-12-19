import { siteUrl } from "./site";

export default function sitemap() {
	return ["", "/projects", "/experience"].map((path) => ({
		url: `${siteUrl}${path}`,
		lastModified: new Date(),
	}));
}
