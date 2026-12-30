export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
	urls: ['https://edenware.app/snapaway/bin/SnapAway_setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://edenware.app/snapaway',
	},
});
