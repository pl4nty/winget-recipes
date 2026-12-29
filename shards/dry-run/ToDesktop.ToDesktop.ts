export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.todesktop.com/2108257l5oobyoe/td-latest.json',
		path: 'version',
	},
	urls: ['artifacts.nsis.x64.url'],
});
