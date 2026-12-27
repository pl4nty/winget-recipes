// Release tags are translation builds (en.5-nightly.<date>), and each release has a zip per Domino version.
export default defineShard({
	strategy: async () => {
		const { assets, rawTag } = await Anthelion.getLatestRelease({
			owner: 'Hans5958',
			repo: 'Domino-English-Translation',
			kind: 'all',
		});
		const [latest] = assets
			.map(({ name, browser_download_url: url }) => ({
				version: /^Domino(\d+)_Translated\.zip$/.exec(name)?.[1],
				url,
			}))
			.filter((asset) => asset.version)
			.sort((a, b) => Number(b.version) - Number(a.version));
		if (!latest) throw new Error(`No Domino<version>_Translated.zip asset on ${rawTag}`);

		return { version: latest.version!, data: { url: latest.url, rawTag } };
	},
	urls: ({ data: { url } }) => [url],
	releaseNotes: ({ data: { rawTag } }) => ({
		source: 'github',
		owner: 'Hans5958',
		repo: 'Domino-English-Translation',
		tag: rawTag,
		cleanup: false,
	}),
});
