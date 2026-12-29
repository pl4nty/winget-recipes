export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://aka.ms/sqlpackage-windows'],
		regex: /sqlpackage-win-x64-en-(\d+\.\d+\.\d+)(?:\.\d+)?\.zip/i,
		maxRedirects: 2,
	},
});
