export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'http://download.samygo.tv/PC%20Applications/',
		regex: /href="Shell%20Enabler%20\(v(\d+(?:\.\d+)+)\)\.zip"/i,
	},
	urls: ['http://download.samygo.tv/PC%20Applications/Shell%20Enabler%20(v{version}).zip'],
});
