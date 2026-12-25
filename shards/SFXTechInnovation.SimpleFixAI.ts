export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://updates.simplefixai.com/latest.json',
	},
	urls: ['https://updates.simplefixai.com/SimpleFixAI_{version}_x64-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.simplefixai.com/changelog',
	},
});
