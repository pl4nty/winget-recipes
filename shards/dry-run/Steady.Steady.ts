export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.todesktop.com/250228ns15hrp4z/td-latest.json',
		path: 'version',
	},
	urls: ['artifacts.nsis.x64.url'],
});
