// Releases are tagged v2.5.91 while the setup carries the package version, e.g. Rubberduck.Setup.2.5.9.6316.exe.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'rubberduck-vba',
			repo: 'Rubberduck',
			useLatestEndpoint: true,
			assetRegex: /^Rubberduck\.Setup\.\d+(?:\.\d+)+\.exe$/i,
		});
		const [url] = release.urls();
		const version = url?.match(/Rubberduck\.Setup\.(\d+(?:\.\d+)+)\.exe$/)?.[1];
		if (!url || !version) throw new Error(`No setup in Rubberduck release ${release.rawTag}`);

		return { version, data: { url, release } };
	},
	urls: ({ data: { url } }) => [{ url, overrides: { Architecture: 'x86' } }],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'rubberduck-vba',
		repo: 'Rubberduck',
		tag: release.rawTag,
	}),
});
