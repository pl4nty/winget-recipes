// PackageVersion carries the build number (1.16.0.5575), which only appears in
// the installer file names, not in the release tag.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({ owner: 'nelson-lang', repo: 'nelson' });
		const urls = release.urls();
		const x64 = urls.find((url) => /\/Nelson-\d+(?:\.\d+)+-x86-64\.exe$/.test(url));
		const arm64 = urls.find((url) => /\/Nelson-\d+(?:\.\d+)+-ARM64\.exe$/.test(url));
		if (!x64 || !arm64) throw new Error(`Missing Nelson installers in ${release.rawTag}`);
		const {
			captures: { version },
		} = Anthelion.match(x64, /\/Nelson-(?<version>\d+(?:\.\d+)+)-x86-64\.exe$/);

		return { version, data: { x64, arm64, release } };
	},
	urls: ({ data: { x64, arm64 } }) => [x64, arm64],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'nelson-lang',
		repo: 'nelson',
		tag: release.rawTag,
		cleanup: false,
	}),
});
