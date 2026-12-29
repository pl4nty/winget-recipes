export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://seqora.dev/releases/',
		regex: /-version">(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://releases.seqora.dev/releases/{version}/updater/Seqora_{version}_windows-x86_64-setup.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://seqora.dev/releases/',
	},
});
