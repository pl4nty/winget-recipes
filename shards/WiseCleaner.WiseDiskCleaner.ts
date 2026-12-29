export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://www.wisecleaner.com/index.php?r=download-product/latest-version&product=wise-disk-cleaner',
		],
		regex: /\/WDCFree_(?<version>\d+\.\d+\.\d+)\.\d+\.exe$/i,
	},
});
