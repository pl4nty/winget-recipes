export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.tableau.com/downloads/public/pc64'],
		regex: /-(?<release>\d{4}-\d+-\d+)\.exe/,
	},
	version: { source: 'product' },
	urls: ['https://downloads.tableau.com/public/TableauPublicDesktop-64bit-{captures.release}.exe'],
});
