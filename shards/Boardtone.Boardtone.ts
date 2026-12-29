export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://boardtone.pages.dev/download/Boardtone-Setup-0.1.0.exe'],
		regex: /Boardtone-Setup-(\d+(?:\.\d+)+)/i,
	},
});
