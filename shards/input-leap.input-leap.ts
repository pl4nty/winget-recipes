// winget-pkgs versions this package as <tag without v>-release (3.0.2-release), so keep
// that suffix. Not every release ships a Windows installer (v3.0.3 has none), so pick the
// greatest version that does.
const owner = 'input-leap';
const repo = 'input-leap';

export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner,
			repo,
			sortByVersion: true,
			assetRegex: /windows.*\.exe$/i,
		});

		return { version: `${release.version}-release`, data: { release } };
	},
	urls: ({ data: { release } }) =>
		release.urls().map((url) => ({ url, overrides: { Architecture: 'x64' } })),
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner,
		repo,
		tag: release.rawTag,
	}),
});
