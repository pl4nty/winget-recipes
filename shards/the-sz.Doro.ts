export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://the-sz.com/products/doro/',
		regex: /Product: 'doro', Link[^>]*title="Version (\d+\.\d+) &middot;/i,
	},
	urls: ['https://the-sz.com/common/get.php?product=doro&version={version}'],
	releaseNotes: {
		releaseNotesUrl: 'https://the-sz.com/common/history.php?product=doro',
	},
});
