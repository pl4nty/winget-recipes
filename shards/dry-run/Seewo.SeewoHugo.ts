export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['http://e.seewo.com/download/file?code=SeewoHugoSetup'],
		regex: /ewoHugoWebApp_(\d+(?:\.\d+)+)/i,
		maxRedirects: 2,
	},
});
