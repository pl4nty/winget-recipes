export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.counterpath.com/downloads/Bria6ForWindows.php'],
		regex: /\/downloads\/Bria_(\d+(?:\.\d+)+_\d+)\.msi/i,
	},
	version: {
		source: 'display',
	},
});
