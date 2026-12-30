// Upstream keeps the leading `v` in PackageVersion (v1.4.0), which Anthelion strips from detected versions.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'webadderallorg',
			repo: 'Recordly',
		});

		return { version: release.rawTag, data: { release } };
	},
	version: ({ data: { release } }) => release.rawTag,
	urls: ({ data: { release } }) => [
		`https://github.com/webadderallorg/Recordly/releases/download/${release.rawTag}/Recordly-windows-x64.exe`,
	],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'webadderallorg',
		repo: 'Recordly',
		tag: release.rawTag,
	}),
});
