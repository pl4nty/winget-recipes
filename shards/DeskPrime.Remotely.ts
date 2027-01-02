export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://remoto.deskprime.app/downloads/DeskPrime_Remotely_Setup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://deskprime.app',
	},
});
