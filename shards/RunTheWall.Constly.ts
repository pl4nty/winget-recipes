export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://downloads.constly.com/latest.json',
		platforms: ['windows-x86_64'],
	},
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/RunTheWall/constly-app/blob/main/CHANGELOG.md',
	},
});
