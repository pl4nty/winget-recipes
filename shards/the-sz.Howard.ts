export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://the-sz.com/products/howard/',
		regex: /Product: 'howard', Link[^>]*title="Version (\d+\.\d+) &middot;/i,
	},
	urls: ['https://the-sz.com/common/get.php?product=howard&version={version}'],
	releaseNotes: {
		releaseNotesUrl: 'https://the-sz.com/common/history.php?product=howard',
	},
});
