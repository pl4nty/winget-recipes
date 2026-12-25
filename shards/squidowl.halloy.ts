// Halloy tags releases as 2026.9 (or 2026.7.1 for point releases), while the
// package version always has three parts: 2026.9.0, 2026.7.1.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'squidowl',
			repo: 'halloy',
		});

		const parts = release.rawTag.split('.');
		const version = parts.length === 2 ? `${release.rawTag}.0` : release.rawTag;

		return { version, data: { release } };
	},
	urls: ({ data: { release } }) => [
		`https://github.com/squidowl/halloy/releases/download/${release.rawTag}/halloy-installer.exe`,
	],
	releaseNotes: ({ data: { release } }) => ({
		releaseNotesUrl: `https://github.com/squidowl/halloy/releases/tag/${release.rawTag}`,
	}),
});
