export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://www.deedreaderpro.com/download',
		regex: /DeedReaderProSetupVersion(\d+(?:_\d+)+)\.exe/i,
	},
	urls: ['https://www.deedreaderpro.com/downloads/DeedReaderProSetupVersion{version}.exe'],
});
