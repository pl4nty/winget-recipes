export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://api.getfiddler.com/fc/latest?meta=false'],
		regex: /FiddlerSetup\.(\d+(?:\.\d+)+)/i,
	},
});
