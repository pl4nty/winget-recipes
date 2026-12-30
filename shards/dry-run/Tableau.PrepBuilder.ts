export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.tableau.com/downloads/prep/pc64'],
		regex: /TableauPrep-(?<release>\d{4}-\d+-\d+)\.exe/,
	},
	version: { source: 'product' },
	urls: ['https://downloads.tableau.com/tssoftware/TableauPrep-{captures.release}.exe'],
});
