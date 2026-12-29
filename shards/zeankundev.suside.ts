// Rebuild releases such as 2.3.3.1 ship Suside_Installer_2.3.3_win.exe, and the package
// version follows the installer name, not the tag.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'zeankundev',
			repo: 'suside',
			useLatestEndpoint: true,
		});
		const url = release
			.urls()
			.find((url) => /\/Suside(?:\.Editor)?_Installer_[\d.]+_win\.exe$/.test(url));
		if (!url) throw new Error(`No Windows installer in Suside ${release.rawTag}`);
		const {
			groups: [version],
		} = Anthelion.match(url, /_Installer_(\d+(?:\.\d+)+)_win\.exe$/);

		return { version, data: { url, release } };
	},
	urls: ({ data: { url } }) => [url],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'zeankundev',
		repo: 'suside',
		tag: release.rawTag,
	}),
});
