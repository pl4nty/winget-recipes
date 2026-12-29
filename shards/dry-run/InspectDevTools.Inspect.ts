export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.todesktop.com/231013edhal6kvv/td-latest.json',
		path: 'version',
	},
	urls: ['artifacts.nsis.x64.url', 'artifacts.nsis.arm64.url'],
});
