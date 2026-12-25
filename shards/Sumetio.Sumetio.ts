export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sumetio.pl/pobierz/',
		regex: /Sumetio-(\d+(?:\.\d+)+)-setup\.exe/i,
	},
	urls: ['https://pobierz.sumetio.pl/Sumetio-{version}-setup.exe'],
});
