export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://cdn-r2.rgsvc.io/public/files/RAGEMultiplayer_Setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://cdn-r2.rgsvc.io/public/files/RAGEMultiplayer_Setup.exe',
		header: 'etag',
	},
	replace: true,
});
