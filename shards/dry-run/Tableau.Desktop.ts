export default defineShard({
	version: { source: 'display' },
	strategy: async () => {
		const xml = await Anthelion.ky('https://downloads.tableau.com/TableauAutoUpdate.xml').text();
		const versions = [...xml.matchAll(/latestVersionPath="esdalt\/([\d.]+)"/g)].map(([, v]) => v!);

		return { version: versions.sort(Anthelion.compareVersions).at(-1)! };
	},
	urls: ['https://downloads.tableau.com/esdalt/{version}/TableauDesktop-64bit-{version|.|-}.exe'],
});
