export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://download.2gis.com/arhives/2GISShell-3.16.3.0.msi'],
		regex: /2GISShell-(\d+(?:\.\d+)+)/i,
	},
});
