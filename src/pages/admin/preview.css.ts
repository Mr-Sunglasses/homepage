import type { APIRoute } from "astro";

// The site's stylesheets, for the admin panel's preview pane.
const files = import.meta.glob<string>("/src/styles/*.css", {
	query: "?raw",
	import: "default",
	eager: true,
});

export const GET: APIRoute = () =>
	new Response(Object.values(files).join("\n"), {
		headers: { "content-type": "text/css; charset=utf-8" },
	});
