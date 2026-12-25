export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://www.wisecleaner.com/index.php?r=download-product/latest-version&product=wise-memory-optimizer',
		],
		regex: /\/soft\/WMOSetup_(\d+\.\d+\.\d+)\.\d+\.exe$/i,
	},
	releaseNotes: {
		releaseNotesUrl:
			'https://wisecleaner.blogspot.com/search?q=%22Wise+Memory+Optimizer+v{version}%22',
	},
});
