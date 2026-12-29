export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.todesktop.com/230315odxzy6c7w/td-latest.json',
		path: 'version',
	},
	urls: ['artifacts.nsis.x64.url'],
});
