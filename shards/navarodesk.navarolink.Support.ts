export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://dl.navarodesk.com/navarolink/support/1.2.247'],
		regex: /avarolink\/support\/(\d+(?:\.\d+)+)/i,
	},
});
