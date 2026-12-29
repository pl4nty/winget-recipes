// Upstream keeps the tag's `v` in PackageVersion (v1.01), which Anthelion strips from detected versions.
// The asset name gained a `v` in v1.02 (AdviseeDocFiller-Setup-v1.02.exe), so match either form.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'Yaksharo',
			repo: 'appraisal-filler',
		});

		return { version: release.rawTag, data: { release } };
	},
	version: ({ data: { release } }) => release.rawTag,
	urls: ({ data: { release } }) =>
		release
			.urls()
			.filter((url) => /\/AdviseeDocFiller-Setup-v?\d+(?:\.\d+)*\.exe$/.test(url))
			.map((url) => ({ url, overrides: { Architecture: 'x64' as const } })),
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'Yaksharo',
		repo: 'appraisal-filler',
		tag: release.rawTag,
	}),
});
