export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.wakdev.com/en/apps/nfc-tools-pc-mac.html',
		regex: /Latest version: (?<version>\d+(?:\.\d+)+)</i,
	},
	urls: ['https://apps.wakdev.com/ntgui/releases/download.php?version=windows'],
});
