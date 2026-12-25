export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://voicenote.au/download',
		regex: /voicenote-(?<version>\d+(?:\.\d+)+)-windows-x64\.exe/i,
	},
	urls: [
		'https://voicenote.au/download/voicenote-{version}-windows-x64.exe',
		'https://voicenote.au/download/voicenote-{version}-windows-arm64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://voicenote.au/changelog',
	},
});
