export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.todesktop.com/2103113exw0uno5/td-latest.json',
		path: 'version',
	},
	urls: ['artifacts.nsis.x64.url'],
});
