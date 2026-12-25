export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mobiledit.com/download-list/sim-cloning-tool',
		regex: /\/mobiledit!\/setup_SimClone_(?<version>\d+(?:_\d+)+)\.exe/i,
	},
	version: '{captures.version|_|.}.0',
	urls: ['https://download.mobiledit.com/mobiledit!/setup_SimClone_{captures.version}.exe'],
});
