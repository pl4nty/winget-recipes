export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://the-sz.com/products/temple/',
		regex: /Product: 'temple', Link[^>]*title="Version (\d+(?:\.\d+)+) &middot;/i,
	},
	urls: ['https://the-sz.com/products/temple/history/{version}/Temple.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://the-sz.com/common/history.php?product=temple',
	},
});
