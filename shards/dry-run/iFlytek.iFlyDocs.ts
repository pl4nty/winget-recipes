export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://download.iflydocs.com/pc_win'],
		regex: /iflydocs-(\d+(?:\.\d+)+)/i,
	},
});
