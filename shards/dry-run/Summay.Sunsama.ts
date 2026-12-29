export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.todesktop.com/2003096gmmnl0g1/td-latest.json',
		path: 'version',
	},
	urls: ['artifacts.nsis.x64.url', 'artifacts.nsis.arm64.url'],
});
