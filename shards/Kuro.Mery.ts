export default defineShard({
	strategy: async () => {
		const files = await Promise.all(
			[11013, 11901].map(async (id) => {
				const page = await fetch(
					`https://forest.watch.impress.co.jp/library/software/mery/download_${id}.html`,
				).then((response) => response.text());
				return Anthelion.match(
					page,
					/(https:\/\/dforest\.watch\.impress\.co\.jp\/[^"' ]+\/MerySetup-(?:x64-)?(\d+(?:\.\d+)+)\.exe)/,
				).groups;
			}),
		);

		return { version: files[1]![1]!, data: { links: files.map(([link]) => link!) } };
	},
	urls: ({ data: { links } }) => links,
});
