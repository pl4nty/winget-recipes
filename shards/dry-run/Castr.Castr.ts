export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.todesktop.com/210610elr9v3cm6/td-latest.json',
		path: 'version',
	},
	urls: ['artifacts.nsis.x64.url'],
});
