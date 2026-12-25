export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://georgielabs.net/',
		regex: /Windows 7\/8\/10\/11<br>\s*\((?<version>\d+(?:\.\d+)+)\)/i,
	},
	urls: ['https://georgielabs.net/SoundWire_Server_setup7-8-10.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://georgielabs.net/',
	},
});
