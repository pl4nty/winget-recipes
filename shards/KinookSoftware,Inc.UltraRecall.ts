export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.kinook.com/Download/UltraRecallProX64Eval.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.kinook.com/Download/UltraRecallProX64Eval.exe',
		header: 'etag',
	},
	replace: true,
});
