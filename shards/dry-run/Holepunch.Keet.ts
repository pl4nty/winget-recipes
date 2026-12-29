export default defineShard({
	strategy: 'sort-versions',
	version: '{version}.0',
	sortVersions: {
		url: 'https://static.keet.io/downloads/',
		regex: /href="(\d+(?:\.\d+)+)\//i,
	},
	urls: ['https://static.keet.io/downloads/{version}/Keet.msix'],
});
