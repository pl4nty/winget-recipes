export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://qgis.org/download/').text();
		// The page offers the long-term version and the latest version.
		const release = [...page.matchAll(/QGIS-OSGeo4W-(\d+(?:\.\d+)+)-\d+\.msi/gi)]
			.sort((a, b) => Anthelion.compareVersions(a[1]!, b[1]!))
			.at(-1);
		if (!release) throw new Error('No QGIS installer found');

		return { version: release[1]!, data: { file: release[0] } };
	},
	urls: ({ data: { file } }) => [`https://qgis.org/downloads/${file}`],
});
