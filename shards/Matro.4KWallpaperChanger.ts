// Upstream keeps the leading "v" in PackageVersion (v3.0.0), which anthelion strips from detected versions.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'Matro81',
			repo: '4K-Wallpaper-App',
		});

		return { version: release.rawTag, data: { release } };
	},
	version: ({ data: { release } }) => release.rawTag,
	urls: ({ data: { release } }) =>
		release
			.urls()
			.filter((url) => /\/4KWallpaperChanger[^/]*Setup[^/]*\.exe$/i.test(url))
			.map((url) => ({ url, overrides: { Architecture: 'x64' } })),
	releaseNotes: ({ data: { release } }) => ({
		releaseNotesUrl: `https://github.com/Matro81/4K-Wallpaper-App/releases/tag/${release.rawTag}`,
	}),
});
