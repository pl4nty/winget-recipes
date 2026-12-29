export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.todesktop.com/230123e4n6961tb/td-latest.json',
		path: 'version',
	},
	urls: ['artifacts.nsis.x64.url'],
});
