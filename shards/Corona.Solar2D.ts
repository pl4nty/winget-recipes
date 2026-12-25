export default defineShard({
	strategy: async () => {
		const { rawTag, urls } = await Anthelion.getLatestRelease({
			owner: 'coronalabs',
			repo: 'corona',
			assetRegex: /^Solar2D-Windows-\d{4}\.\d+\.msi$/i,
		});
		const [url] = urls();
		// Upstream versions are <two-digit build year>.0.<build>.
		const [, year, build] = /-20(\d{2})\.(\d+)\.msi$/.exec(url ?? '') ?? [];
		if (!url || !year) throw new Error('No Solar2D Windows installer found');

		return { version: `${year}.0.${build}`, data: { url, rawTag } };
	},
	urls: ({ data: { url } }) => [{ url, overrides: { Architecture: 'neutral' } }],
	releaseNotes: ({ data: { rawTag } }) => ({
		releaseNotesUrl: `https://github.com/coronalabs/corona/releases/tag/${rawTag}`,
	}),
});
