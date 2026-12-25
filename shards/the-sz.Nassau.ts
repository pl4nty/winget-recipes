export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://the-sz.com/products/nassau/',
		regex: /title="Version (\d+\.\d+) &middot;/i,
	},
	urls: ['https://the-sz.com/products/nassau/history/{version}/Nassau.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://the-sz.com/common/history.php?product=nassau',
	},
});
