export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.circleback.ai/windows/nsis/x64'],
	state: {
		source: 'response-header',
		url: 'https://download.circleback.ai/windows/nsis/x64',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://circleback.ai/releases',
	},
});
