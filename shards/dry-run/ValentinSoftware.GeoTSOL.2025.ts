export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'product',
	},
	redirectMatch: {
		url: ['https://valentin-software.com/downloads/geotsol/latest'],
		regex: /setup_geotsol_(\d+(?:[._-]\d+)*)/i,
	},
});
