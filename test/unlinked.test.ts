import { describe, expect, it } from "vitest";
import { findUnlinkedMentions } from "../src/unlinked";

describe("findUnlinkedMentions", () => {
	it("matches a note name and multiple aliases", () => {
		const mentions = findUnlinkedMentions(
			"Filename, first alias, and SECOND ALIAS. Project Atlas.",
			{},
			["Filename", "first alias", "second alias", "Atlas", "Project Atlas"],
		);

		expect(mentions.map((mention) => mention.displayText)).toEqual([
			"Filename",
			"first alias",
			"SECOND ALIAS",
			"Project Atlas",
		]);
	});

	it("still ignores names shorter than two characters", () => {
		const mentions = findUnlinkedMentions("A is a single-letter alias.", {}, ["A"]);

		expect(mentions).toEqual([]);
	});
});
