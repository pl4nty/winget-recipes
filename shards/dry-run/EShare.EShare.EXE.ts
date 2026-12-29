export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://eshare.app/winclient.php'],
		regex: /EShare_Win_v(\d+(?:\.\d+)+)/i,
		maxRedirects: 2,
	},
});
