export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://www.wisecleaner.com/index.php?r=download-product/latest-version&product=wise-video-converter',
		],
		regex: /\/soft\/WVCSetup_(\d+\.\d+\.\d+)\.\d+\.exe$/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.wisecleaner.com/blog_sort_27.html',
	},
});
