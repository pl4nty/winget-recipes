export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://tucnak.nagano.cz/download.php',
		regex: /Tucnak-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://tucnak.nagano.cz/Tucnak-{version}.exe'],
});
