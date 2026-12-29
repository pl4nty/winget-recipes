export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://api.4dforest.com/get/4dforest-setup-0.0.2.exe?from=winget'],
		regex: /4dforest-setup-(\d+(?:\.\d+)+)/i,
	},
});
