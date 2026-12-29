export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.idmelon.com/downloads/pairing_tool/meta.json',
		path: 'apps.0.platforms.0.versions.0.version',
	},
	urls: ['https://www.idmelon.com/downloads/pairing_tool/stable/setup.exe'],
});
