export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://downloads.usbradar.com/latest/usbradar-standard/setup'],
	state: {
		source: 'response-header',
		url: 'https://downloads.usbradar.com/latest/usbradar-standard/setup',
		header: 'content-length',
		method: 'get',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.usbradar.com/changelog/',
	},
	replace: true,
});
