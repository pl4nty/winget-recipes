export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://the-sz.com/products/trion/',
		regex: /Product: 'trion', Link[^>]*title="Version (\d+(?:\.\d+)+) &middot;/i,
	},
	urls: ['https://the-sz.com/products/trion/history/{version}/Trion.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://the-sz.com/common/history.php?product=trion',
	},
});
