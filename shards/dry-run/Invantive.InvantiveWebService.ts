export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.invantive.com/',
		regex: /\s*Service\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://cloud.invantive.eu/download/invantive-web-service'],
});
