export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://static.jitbit.com/mr/MacroRecorderSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://static.jitbit.com/mr/MacroRecorderSetup.exe',
		header: 'etag',
	},
	replace: true,
});
