export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://www.tubedigger.com/TubeDigger_Install.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.tubedigger.com/TubeDigger_Install.exe',
		header: 'etag',
	},
	replace: true,
});
