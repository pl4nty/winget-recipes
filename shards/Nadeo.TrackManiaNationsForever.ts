export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['http://files.trackmaniaforever.com/tmnationsforever_setup.exe'],
	state: {
		source: 'response-header',
		url: 'http://files.trackmaniaforever.com/tmnationsforever_setup.exe',
		header: 'etag',
	},
	replace: true,
});
