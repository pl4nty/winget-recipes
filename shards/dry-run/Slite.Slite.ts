export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.todesktop.com/20062929x31pwfi/td-latest.json',
		path: 'version',
	},
	urls: ['artifacts.nsis.x64.url'],
});
