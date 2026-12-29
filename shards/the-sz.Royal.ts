export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://the-sz.com/products/royal/',
		regex: /class="download-link"[^>]*title="Version (?<version>\d+(?:\.\d+)+) &middot;/i,
	},
	urls: ['https://the-sz.com/products/royal/history/{version}/Royal.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://the-sz.com/common/history.php?product=royal',
	},
});
