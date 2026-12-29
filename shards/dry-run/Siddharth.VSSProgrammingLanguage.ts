// Not every release has the setup exe.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'siddharth-1118',
			repo: 'vss-language',
			sortByVersion: true,
			assetRegex: /^VSS-.*Setup\.exe$/i,
		});

		return { version: release.version, data: { release } };
	},
	urls: ({ data: { release } }) =>
		release.urls().map((url) => ({ url, overrides: { Architecture: 'x64' as const } })),
});
