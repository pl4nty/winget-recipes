export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://tryklakk.com/download/klakk-windows.exe'],
		regex: /Klakk-(\d+(?:\.\d+)+)/i,
	},
});
