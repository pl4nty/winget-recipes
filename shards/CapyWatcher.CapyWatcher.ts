export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://capywatcher.com/download/1.1.7.msi'],
		regex: /download\/(\d+(?:\.\d+)+)/i,
	},
});
