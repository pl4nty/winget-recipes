export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://dl.navarodesk.com/navarolink/support'],
		regex: /navarolink\/support\/(\d+(?:\.\d+)+)/i,
	},
});
