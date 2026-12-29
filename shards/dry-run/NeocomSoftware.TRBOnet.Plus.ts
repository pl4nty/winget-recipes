export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://trbonet.com/downloads/',
		regex: /TRBOnet\.Plus_(\d+(?:\.\d+)+)\.zip/i,
	},
	urls: ['https://cdn.trbonet.com/download/plus/{version}/TRBOnet.Plus_{version}.zip'],
});
