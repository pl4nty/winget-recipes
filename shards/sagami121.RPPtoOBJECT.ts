// Tags look like 1.0Beta3, but the package versions are lower case (1.0beta3).
// The releases may be marked as prereleases, so include them.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'sagami121',
			repo: 'RPPtoOBJECT',
			kind: 'all',
		});

		const version = release.rawTag.replace(/^v/i, '').toLowerCase();
		const urls = () =>
			release
				.urls()
				.filter((url) => /\/RPPtoOBJECT_[^/]+_Setup\.exe$/i.test(url))
				.map((url) => ({ url, overrides: { Architecture: 'x64' as const } }));

		return { version, data: { urls, release } };
	},
	urls: ({ data: { urls } }) => urls(),
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'sagami121',
		repo: 'RPPtoOBJECT',
		tag: release.rawTag,
	}),
});
