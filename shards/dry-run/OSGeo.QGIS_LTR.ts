export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://qgis.org/downloads/',
		regex: /QGIS-OSGeo4W-(\d+(?:\.\d+)+)-1\.msi/i,
	},
	urls: ['https://qgis.org/downloads/QGIS-OSGeo4W-{version}-1.msi'],
});
