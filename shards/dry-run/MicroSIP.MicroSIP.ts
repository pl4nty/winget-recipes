export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.microsip.org/downloads',
		regex: /download\/MicroSIP-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.microsip.org/download/MicroSIP-{version}.exe'],
});
