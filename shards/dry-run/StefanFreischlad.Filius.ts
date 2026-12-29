export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.lernsoftware-filius.de/Herunterladen',
		regex: /Filius-Setup_with-JRE-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.lernsoftware-filius.de/downloads/Setup/Filius-Setup_with-JRE-{version}.exe'],
});
