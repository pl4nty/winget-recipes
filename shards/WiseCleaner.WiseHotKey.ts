export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://www.wisecleaner.com/index.php?r=download-product/latest-version&product=wise-hotkey',
		],
		regex: /\/soft\/WHKSetup_(\d+\.\d+\.\d+)\.\d+\.exe$/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.wisecleaner.com/blog_sort_20.html',
	},
});
