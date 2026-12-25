export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://downloads.sagt.ai/Sagt.ai-setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://downloads.sagt.ai/Sagt.ai-setup.exe',
		header: 'etag',
	},
});
