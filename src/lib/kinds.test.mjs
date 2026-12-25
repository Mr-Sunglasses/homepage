import assert from "node:assert/strict";
import { test } from "node:test";
import { kindOfPath, openingLines } from "./kinds.mjs";

test("pages know their kind; poems aren't articles", () => {
	assert.equal(kindOfPath("/posts/poems/a-minor-bird/"), "poem");
	assert.equal(kindOfPath("/writing/poems/"), "poem");
	assert.equal(kindOfPath("/posts/mastering-cron/"), "article");
	assert.equal(kindOfPath("/tils/topics/bash/"), "til");
	assert.equal(kindOfPath("/photos/"), "trip");
	assert.equal(kindOfPath("/"), undefined);
	assert.equal(kindOfPath("/tags/notes/"), undefined);
});

test("a poem opens with its first lines, without colour codes or blanks", () => {
	const poem =
		"# Title\n\n```ansi\n\u001b[31mOne,  \u001b[0m\n\u001b[31m\u001b[0m\n\u001b[31mtwo\u001b[0m\nthree\nfour\n```\n";
	assert.deepEqual(openingLines(poem), ["One,", "two", "three"]);
	assert.deepEqual(openingLines(poem, 1), ["One,"]);
});

test("a prose poem opens with the start of its text", () => {
	assert.deepEqual(openingLines("# Title\n\nIt was noon."), ["It was noon."]);
	assert.deepEqual(openingLines(""), []);
});
