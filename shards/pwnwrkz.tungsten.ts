// Upstream keeps the leading "v" in PackageVersion (v3.1.1), which Anthelion strips from detected versions.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'pwnwrkz',
			repo: 'tungsten',
		});

		const urls = () => {
			const url = release
				.urls()
				.find((u) => u.endsWith('/tungsten-cli-x86_64-pc-windows-msvc.zip'));
			if (!url) throw new Error(`tungsten x64 zip not found in ${release.rawTag}`);
			return [url];
		};

		return { version: release.rawTag, data: { urls, release } };
	},
	version: ({ data: { release } }) => release.rawTag,
	urls: ({ data: { urls } }) => urls(),
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'pwnwrkz',
		repo: 'tungsten',
		tag: release.rawTag,
	}),
});
