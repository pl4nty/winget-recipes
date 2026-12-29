export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.obdautodoctor.com/download/',
		regex: /download=obd-auto-doctor_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://cdn2.obdautodoctor.com/release/obd-auto-doctor_{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.obdautodoctor.com/release-notes/',
	},
});
