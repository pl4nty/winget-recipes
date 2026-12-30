export default defineShard({
	strategy: 'redirect-match',
	version: '{version|_|.}',
	redirectMatch: {
		url: ['https://valentin-software.com/downloads/pvsol-premium/latest'],
		regex: /setup_pvsolpremium_(2027(?:_\d+)+)/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://valentin-software.com/en/products/pvsol-premium/#release-notes',
	},
});
