export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://clip2net.com/upload/?getlatest=2'],
		regex: /2021-01-19-Clip2NetSetup(\d+(?:\.\d+)+)/i,
	},
});
