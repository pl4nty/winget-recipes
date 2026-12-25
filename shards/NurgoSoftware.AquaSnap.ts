export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.nurgo-software.com/download/AquaSnap.msi'],
	state: {
		source: 'response-header',
		url: 'https://www.nurgo-software.com/download/AquaSnap.msi',
		header: 'last-modified',
	},
	replace: true,
});
