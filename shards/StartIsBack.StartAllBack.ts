export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.startallback.com/download.php'],
		regex: /\/StartAllBack_(\d+(?:\.\d+)+)_setup\.exe/i,
	},
});
