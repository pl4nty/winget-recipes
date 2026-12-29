export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://sigmasistemi.github.io/giant3/GiantClient_setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://sigmasistemi.github.io/giant3/GiantClient_setup.exe',
		header: 'etag',
	},
	replace: true,
});
