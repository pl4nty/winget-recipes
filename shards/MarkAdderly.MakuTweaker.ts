// Releases are tagged by release number (release58), so read the package
// version from the installer asset name (MakuTweaker.5.8.7.Setup.exe).
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'MarkAdderly',
			repo: 'MakuTweaker',
			useLatestEndpoint: true,
		});

		const urls = () =>
			release.urls().filter((url) => /\/MakuTweaker\.\d+(?:\.\d+)+\.Setup\.exe$/i.test(url));
		const version = Anthelion.match(urls()[0] ?? '', /\/MakuTweaker\.(\d+(?:\.\d+)+)\.Setup\.exe$/i)
			.groups[0];

		return { version, data: { urls, release } };
	},
	urls: ({ data: { urls } }) => urls(),
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'MarkAdderly',
		repo: 'MakuTweaker',
		tag: release.rawTag,
	}),
});
