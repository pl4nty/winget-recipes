export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.todesktop.com/220806rvletlw4t/td-latest.json',
		path: 'version',
	},
	urls: ['artifacts.nsis.x64.url'],
});
