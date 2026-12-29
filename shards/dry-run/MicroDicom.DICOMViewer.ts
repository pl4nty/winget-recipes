export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.microdicom.com/downloads.html',
		regex: /MicroDicom-(\d+(?:\.\d+)+)-Setup\.exe/i,
	},
	urls: ['https://www.microdicom.com/downloads/Software/MicroDicom-{version}-Setup.exe'],
});
