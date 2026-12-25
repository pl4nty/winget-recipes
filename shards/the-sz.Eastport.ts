export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://the-sz.com/products/eastport/',
		regex: /Product: 'eastport', Link[^>]*title="Version (\d+\.\d+) &middot;/i,
	},
	urls: ['https://the-sz.com/common/get.php?product=eastport&version={version}'],
	releaseNotes: {
		releaseNotesUrl: 'https://the-sz.com/common/history.php?product=eastport',
	},
});
