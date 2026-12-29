export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://live.vslcloud.com/GetLatest'],
		regex: /tyclientdownloads\/(\d+(?:\.\d+)+)/i,
	},
});
