export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://aplicaai.app/download/AplicaAI-Local-Setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://aplicaai.app/download/AplicaAI-Local-Setup.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://aplicaai.app',
	},
	replace: true,
});
