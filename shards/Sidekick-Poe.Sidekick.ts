// Upstream keeps the leading v in PackageVersion (v2026.8.7), which Anthelion strips from detected versions.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'Sidekick-Poe',
			repo: 'Sidekick',
		});

		const urls = () => {
			const url = release.urls().find((u) => u.endsWith('/Sidekick-windows-x64-Setup.exe'));
			if (!url) throw new Error(`Sidekick x64 setup not found in ${release.rawTag}`);
			return [url];
		};

		return { version: release.rawTag, data: { urls, release } };
	},
	version: ({ data: { release } }) => release.rawTag,
	urls: ({ data: { urls } }) => urls(),
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'Sidekick-Poe',
		repo: 'Sidekick',
		tag: release.rawTag,
	}),
});
