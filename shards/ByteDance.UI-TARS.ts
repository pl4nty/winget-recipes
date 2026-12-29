// The repository also releases other apps, so the newest release carrying the UI-TARS setup is picked by version.
// The NSIS/Squirrel stub is x86, but the installed UI-TARS.exe is x64.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'bytedance',
			repo: 'UI-TARS-desktop',
			sortByVersion: true,
			perPage: 100,
			assetRegex: /^UI-TARS-\d+(?:\.\d+)+-Setup\.exe$/i,
		});

		return { version: release.version, data: { release } };
	},
	urls: ({ data: { release } }) =>
		release.urls().map((url) => ({ url, overrides: { Architecture: 'x64' as const } })),
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'bytedance',
		repo: 'UI-TARS-desktop',
		tag: release.rawTag,
	}),
});
