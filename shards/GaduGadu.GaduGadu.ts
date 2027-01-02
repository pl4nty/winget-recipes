export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://im-updates.gg.pl/files/release/windows/en-GB'],
		regex: /oenix\/app\/release\/(\d+(?:\.\d+)+)/i,
		maxRedirects: 2,
	},
});
