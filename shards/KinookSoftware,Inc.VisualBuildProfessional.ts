export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.kinook.com/Download/VisBuildProX64Eval.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.kinook.com/Download/VisBuildProX64Eval.exe',
		header: 'last-modified',
	},
	replace: true,
});
