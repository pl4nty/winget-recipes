export default defineShard({
	strategy: 'redirect-match',
	version: '{version|_|.}',
	redirectMatch: {
		url: ['https://valentin-software.com/downloads/pvsol/latest'],
		regex: /setup_pvsol_(\d+(?:_\d+)+)/i,
	},
});
