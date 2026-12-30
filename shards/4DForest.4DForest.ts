export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://api.4dforest.com/get/latest?from=site'],
		regex: /4dforest-setup-(\d+(?:\.\d+)+)/i,
	},
});
