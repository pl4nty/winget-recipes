// Tags are zero-padded dates (v2026.01.05.01), but the package version drops
// the leading zeros (2026.1.5.1).
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'vinaypamnani',
			repo: 'wmie',
		});

		const { groups } = Anthelion.match(release.rawTag, /^v?(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
		const version = groups.map((part) => String(Number(part))).join('.');

		const urls = () => release.urls().filter((url) => /\/WmiExplorer-[\d.]+\.zip$/.test(url));

		return { version, data: { urls, release } };
	},
	urls: ({ data: { urls } }) => urls(),
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'vinaypamnani',
		repo: 'wmie',
		tag: release.rawTag,
	}),
});
