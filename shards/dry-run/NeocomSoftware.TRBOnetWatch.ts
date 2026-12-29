export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://trbonet.com/downloads/',
		regex: /TRBOnet\.Watch_(\d+(?:\.\d+)+)\.zip/i,
	},
	urls: ['https://cdn.trbonet.com/download/watch/{version}/TRBOnet.Watch_{version}.zip'],
});
