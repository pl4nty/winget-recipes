export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'http://download.samygo.tv/PC%20Applications/',
		regex: /href="SammyWidgets_v(\d+(?:\.\d+)+)\.zip"/i,
	},
	urls: ['http://download.samygo.tv/PC%20Applications/SammyWidgets_v{version}.zip'],
});
