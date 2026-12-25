// What makes each kind of content look like itself: which kind a page
// belongs to (its accent colour, see "Kinds" in global.css), and the opening
// lines of a poem. Plain JavaScript, so the tests can use it.
import { excerpt } from "./og.mjs";

const PATHS = [
	[/^\/(posts|writing)\/poems\//, "poem"],
	[/^\/(posts|writing)\//, "article"],
	[/^\/notes\//, "note"],
	[/^\/tils\//, "til"],
	[/^\/links\//, "link"],
	[/^\/positions\//, "position"],
	[/^\/(travel|photos)\//, "trip"],
];

/** The kind of content a page shows, or undefined for mixed pages. */
export const kindOfPath = (path) =>
	PATHS.find(([pattern]) => pattern.test(path))?.[1];

/**
 * The first `count` lines of a poem, for lists. Poems are set in a code
 * block, to keep their line breaks and any terminal colours; a prose poem
 * has none, so it gives the start of its text instead.
 */
export function openingLines(markdown = "", count = 3) {
	const verse = markdown.match(/^```[^\n]*\n([\s\S]*?)^```/m)?.[1];
	if (!verse) return [excerpt(markdown, 90)].filter(Boolean);
	return (
		verse
			// biome-ignore lint/suspicious/noControlCharactersInRegex: terminal colour codes start with ESC
			.replace(/\u001b\[[\d;]*m/g, "")
			.split("\n")
			.map((line) => line.trim())
			.filter(Boolean)
			.slice(0, count)
	);
}
