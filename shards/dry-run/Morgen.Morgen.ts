export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.todesktop.com/210203cqcj00tw1/td-latest.json',
		path: 'version',
	},
	urls: ['artifacts.nsis.x64.url'],
});
