export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://updates.voicenote.cloud/win32/x64/RELEASES',
		regex: /voice_notes-(\d+(?:\.\d+)+)-full\.nupkg/i,
	},
	urls: ['https://updates.voicenote.cloud/win32/x64/VoiceNotes-{version}-Setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.voicenote.cloud/releases#{version}',
	},
});
