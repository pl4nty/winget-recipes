export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.kotobee.com/download/narrator/win'],
		regex: /kotobeenarrator-(\d+(?:\.\d+)+)/i,
	},
});
