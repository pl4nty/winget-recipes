export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.diskgenius.com/download.php',
		regex: /DGEngSetup(\d+)\.exe/i,
	},
	urls: ['https://download2.eassos.com/DGEngSetup{version}.exe'],
});
