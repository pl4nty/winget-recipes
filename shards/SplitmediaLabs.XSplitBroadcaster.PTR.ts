export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://xspl.it/bc/beta'],
		regex: /\/bc\/beta\/(\d+(?:\.\d+)+)\//,
	},
});
