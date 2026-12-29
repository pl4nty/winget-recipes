export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://www.wisecleaner.com/index.php?r=download-product/latest-version&product=wise-care-365',
		],
		regex: /\/soft\/WiseCare365_(\d+\.\d+\.\d+)\.\d+\.exe$/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://wisecleaner.blogspot.com/search?q=%22Wise+Care+365+v{version}%22',
	},
});
