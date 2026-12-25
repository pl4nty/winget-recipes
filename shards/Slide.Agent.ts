export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://update.slide.tech/agent/SlideAgent.exe'],
	state: {
		source: 'response-header',
		url: 'https://update.slide.tech/agent/SlideAgent.exe',
		header: 'etag',
	},
	replace: true,
});
