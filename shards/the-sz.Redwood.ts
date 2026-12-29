export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://the-sz.com/products/redwood/',
		regex: /title="Version (\d+\.\d+) &middot;/i,
	},
	urls: ['https://the-sz.com/products/redwood/history/{version}/Redwood.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://the-sz.com/common/history.php?product=redwood',
	},
});
