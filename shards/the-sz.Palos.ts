export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://the-sz.com/products/palos/',
		regex: /title="Version (\d+\.\d+) &middot;/i,
	},
	urls: ['https://the-sz.com/products/palos/history/{version}/Palos.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://the-sz.com/common/history.php?product=palos',
	},
});
