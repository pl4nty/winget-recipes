export default defineShard({
	strategy: async () => {
		const { releases } = await Anthelion.ky(
			'https://ulaa.com/release/win/release-manifest.json',
		).json<{ releases: Array<{ chromiumVersion: string; url: string }> }>();
		const release = releases.at(-1)!;

		return { version: release.chromiumVersion, data: { links: [release.url] } };
	},
	urls: ({ data: { links } }) => links,
});
