export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'microsoft',
			repo: 'MSIX-Toolkit',
			sortByVersion: true,
			assetRegex: /^AppInstallerFileBuilder_[\d.]+_x86\.msix$/i,
		});
		const { groups } = Anthelion.match(release.urls()[0]!, /_([\d.]+)_x86\.msix$/);

		return { version: groups[0], data: { release } };
	},
	urls: ({ data: { release } }) => release.urls(),
});
