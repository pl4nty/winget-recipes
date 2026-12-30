export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://verbtm.app/',
		regex: /v(\d+(?:\.\d+)+)\/Verbtm-Setup\.exe/i,
	},
	urls: ['https://download.verbtm.app/v{version}/Verbtm-Setup.exe'],
});
