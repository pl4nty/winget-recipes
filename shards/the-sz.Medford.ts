export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://the-sz.com/products/medford/',
		regex: /class="download-link"[^>]*title="Version (\d+(?:\.\d+)+) &middot;/i,
	},
	urls: ['https://the-sz.com/products/medford/history/{version}/Medford.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://the-sz.com/common/history.php?product=medford',
	},
});
