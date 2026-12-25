export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.compuphase.com/software_termite.htm',
		regex: /software\/termite-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.compuphase.com/software/termite-{version}.exe'],
});
