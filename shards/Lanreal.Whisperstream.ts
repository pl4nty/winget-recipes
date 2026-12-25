export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://releases.whisperstream.io/latest.json',
	},
	urls: ['https://releases.whisperstream.io/Whisperstream_{version}_x64-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://whisperstream.io/changelog',
	},
});
