export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.todesktop.com/250821jjedgsc/td-latest.json',
		path: 'version',
	},
	urls: ['artifacts.nsis.x64.url'],
});
