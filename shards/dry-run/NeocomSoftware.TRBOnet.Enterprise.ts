export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://trbonet.com/downloads/',
		regex: /TRBOnet\.Enterprise_(\d+(?:\.\d+)+)\.zip/i,
	},
	urls: ['https://cdn.trbonet.com/download/enterprise/{version}/TRBOnet.Enterprise_{version}.zip'],
});
