// Releases are filed as AutoWikiBrowser<digits>/AutoWikiBrowser<digits>.zip
// (6510 = 6.5.1.0); the Snapshots folder holds nightly builds and is skipped.
export default defineShard({
	strategy: async () => {
		const feed = await Anthelion.ky(
			'https://sourceforge.net/projects/autowikibrowser/rss?path=/autowikibrowser',
			{
				timeout: 60_000,
				retry: 3,
			},
		).text();

		const {
			groups: [build],
		} = Anthelion.match(feed, /\/autowikibrowser\/AutoWikiBrowser(\d{4})\/AutoWikiBrowser\1\.zip/);

		return { version: build.split('').join('.'), data: { build } };
	},
	urls: ({ data: { build } }) => [
		`https://downloads.sourceforge.net/project/autowikibrowser/autowikibrowser/AutoWikiBrowser${build}/AutoWikiBrowser${build}.zip`,
	],
});
