// The download link on the product page can name an older version than the file, so use the changelog tooltip.
export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://the-sz.com/products/lacey/',
		regex: /Version (\d+(?:\.\d+)+):/i,
	},
	urls: ['https://the-sz.com/common/get.php?product=lacey&version={version}'],
	releaseNotes: {
		releaseNotesUrl: 'https://the-sz.com/common/history.php?product=lacey',
	},
});
