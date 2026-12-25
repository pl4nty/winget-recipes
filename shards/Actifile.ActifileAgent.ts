export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://app.actifile.com/Home/DownloadAgentMsi'],
	state: {
		source: 'response-header',
		url: 'https://app.actifile.com/Home/DownloadAgentMsi',
		header: 'content-length',
	},
});
