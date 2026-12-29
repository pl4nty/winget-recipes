export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'http://download.samygo.tv/PC%20Applications/',
		regex: /href="Signal%20checker%20for%20DVB-T%20\(v(\d+(?:\.\d+)+)\)\.zip"/i,
	},
	urls: [
		'http://download.samygo.tv/PC%20Applications/Signal%20checker%20for%20DVB-T%20(v{version}).zip',
	],
});
