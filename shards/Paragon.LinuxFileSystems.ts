export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://dl.paragon-software.com/demo/linuxwin_trial.msi'],
	state: {
		source: 'response-header',
		url: 'https://dl.paragon-software.com/demo/linuxwin_trial.msi',
		header: 'etag',
	},
	replace: true,
});
