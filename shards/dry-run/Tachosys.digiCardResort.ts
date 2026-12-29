export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://tachosys.com/Product/digicardResort',
		regex: /digiCardResort_(\d+(?:_\d+)+)\.exe/i,
	},
	urls: ['https://www.prosysdev.com/downloads/digiCardResort_{version}.exe'],
});
