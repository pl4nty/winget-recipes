export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://eshare.app/app/msi'],
		regex: /EShareClient_v(\d+(?:\.\d+)+)/i,
		maxRedirects: 2,
	},
});
