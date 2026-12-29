export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://dl.navarodesk.com/navarolink/komplett/1.2.251.0'],
		regex: /varolink\/komplett\/(\d+(?:\.\d+)+)/i,
	},
});
