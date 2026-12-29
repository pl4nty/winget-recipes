export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://link.matchware.com/mindview9'],
		regex: /mindview_b(\d+(?:\.\d+)+)/i,
	},
});
