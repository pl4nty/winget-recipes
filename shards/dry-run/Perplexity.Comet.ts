export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://www.perplexity.ai/rest/browser/download?platform=win_x64&channel=stable'],
});
