export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://appversion.115.com/1/web/1.0/api/chrome',
		path: 'data.win64.version_code',
	},
	urls: ['data.win.version_url', 'data.win64.version_url'],
});
