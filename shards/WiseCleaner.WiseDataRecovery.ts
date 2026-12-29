export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://www.wisecleaner.com/index.php?r=download-product/latest-version&product=wise-data-recovery',
		],
		regex: /\/soft\/WDRSetup_(\d+\.\d+\.\d+)\.\d+\.exe$/i,
	},
	releaseNotes: {
		releaseNotesUrl:
			'https://wisecleaner.blogspot.com/search?q=%22Wise+Data+Recovery+v{version}%22',
	},
});
