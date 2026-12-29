export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.wasstv.net/wasstv.net/EasyPal-07-OCT-2014-Setup.exe'],
		regex: /EasyPal-(\d+)/i,
	},
});
