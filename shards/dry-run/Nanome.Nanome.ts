export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.nanome.ai/versions/latest',
		path: 'results.number',
	},
	urls: ['results.windowsSetupUrl'],
});
