export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://dl.paragon-software.com/demo/hfs_win_uc_trial.msi'],
	state: {
		source: 'response-header',
		url: 'https://dl.paragon-software.com/demo/hfs_win_uc_trial.msi',
		header: 'etag',
	},
	replace: true,
});
