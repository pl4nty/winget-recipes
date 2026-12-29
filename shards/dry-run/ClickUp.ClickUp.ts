export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.todesktop.com/221003ra4tebclw/td-latest.json',
		path: 'version',
	},
	urls: ['artifacts.nsis.x64.url', 'artifacts.msi.x64.url'],
});
