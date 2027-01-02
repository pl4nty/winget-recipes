export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.fullscreensavers.com/download/neontime.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.fullscreensavers.com/download/neontime.exe',
		header: 'etag',
	},
	replace: true,
});
