export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://api.stacher.io/api/update/windows/x64/latest'],
		regex: /\/stacher-(\d+(?:\.\d+)+)-setup\.exe/i,
	},
});
