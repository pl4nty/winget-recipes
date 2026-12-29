export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://the-sz.com/products/cdinfo/',
		regex: /Product: 'cdinfo', Link[^>]*title="Version (\d+\.\d+) &middot;/i,
	},
	urls: ['https://the-sz.com/common/get.php?product=cdinfo&version={version}'],
	releaseNotes: {
		releaseNotesUrl: 'https://the-sz.com/common/history.php?product=cdinfo',
	},
});
