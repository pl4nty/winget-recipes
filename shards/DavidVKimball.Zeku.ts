export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://releases.zeku.dev/latest.json',
		platforms: ['windows-x86_64'],
	},
	releaseNotes: {
		releaseNotesUrl: 'https://zeku.dev/changelog',
	},
});
