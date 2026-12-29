export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://dl.navarodesk.com/navarolink/host/1.2.251.0'],
		regex: /navarolink\/host\/(\d+(?:\.\d+)+)/i,
	},
});
