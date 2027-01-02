export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
	urls: ['https://meduzavpn.com/download/windows'],
	releaseNotes: { releaseNotesUrl: 'https://github.com/txrx13/meduzavpn/releases' },
});
