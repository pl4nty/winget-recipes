export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.tobias-erichsen.de/software/loopmidi.html',
		regex:
			/title="loopMIDI (?<version>\d+(?:\.\d+)+)" href="https:\/\/www\.tobias-erichsen\.de\/wp-content\/uploads\/(?<path>\d{4}\/\d{2})\/loopMIDISetup_[\d_]+\.zip"/i,
	},
	urls: [
		'https://www.tobias-erichsen.de/wp-content/uploads/{captures.path}/loopMIDISetup_{version|.|_}.zip',
	],
});
