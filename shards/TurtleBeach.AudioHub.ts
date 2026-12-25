export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://acpv.prod.turtlebeach.com/support/software/us/270/Audio-Hub.msi'],
		regex: /\/audio-hub_\d+-(\d+(?:\.\d+)+)-[^/]*\.msi$/i,
	},
	version: {
		source: 'display',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://support.turtlebeach.com/s/downloads?language=en_US#/341/Audio-Hub',
	},
});
