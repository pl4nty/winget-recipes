export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://www.wisecleaner.com/index.php?r=download-product/latest-version&product=wise-folder-hider',
		],
		regex: /\/soft\/WFHSetup_(\d+\.\d+\.\d+)\.\d+\.exe$/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://wisecleaner.blogspot.com/search?q=%22Wise+Folder+Hider+v{version}%22',
	},
});
