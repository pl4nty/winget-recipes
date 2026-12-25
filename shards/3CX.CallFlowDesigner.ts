export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://downloads-global.3cx.com/downloads/3CXCallFlowDesigner20.exe'],
	state: {
		source: 'response-header',
		url: 'https://downloads-global.3cx.com/downloads/3CXCallFlowDesigner20.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.3cx.com/blog/change-log/vad-change-log/',
	},
	replace: true,
});
