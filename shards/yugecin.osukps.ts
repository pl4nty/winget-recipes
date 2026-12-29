// Releases are tagged with a date (180218) while the package keeps the
// release title's "v<N>" (v6), including the leading v, which Anthelion strips
// from detected versions. The one portable exe serves every architecture upstream lists.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'yugecin',
			repo: 'osukps',
		});

		const title = /\bv(\d+)\b/i.exec(release.title ?? '');
		if (!title) throw new Error(`No v<N> in release title of ${release.rawTag}: ${release.title}`);

		const [url] = release.urls().filter((url) => /\/osukps\.exe$/i.test(url));
		if (!url)
			throw new Error(`No osukps.exe in ${release.rawTag}: ${release.assetNames().join(', ')}`);

		const version = `v${title[1]}`;

		return { version, data: { version, url, release } };
	},
	version: ({ data }) => data.version,
	urls: ({ data: { url } }) => [
		{ url, overrides: { Architecture: 'x64' } },
		{ url, overrides: { Architecture: 'x86' } },
		{ url, overrides: { Architecture: 'arm' } },
		{ url, overrides: { Architecture: 'arm64' } },
	],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'yugecin',
		repo: 'osukps',
		tag: release.rawTag,
	}),
});
