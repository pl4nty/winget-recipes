export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.pspad.com/download.php',
		regex: /pspad(\d+)_setup\.exe/i,
	},
	urls: ['https://pspad.poradna.net/release/pspad{version}_setup.exe'],
});
