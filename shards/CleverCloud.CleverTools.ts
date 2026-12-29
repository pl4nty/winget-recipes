export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://registry.npmjs.org/clever-tools/latest',
		path: 'version',
	},
	urls: ['https://clever-tools.clever-cloud.com/releases/{version}/clever-tools-{version}_win.zip'],
});
