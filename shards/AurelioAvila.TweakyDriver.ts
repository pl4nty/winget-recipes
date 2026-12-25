export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://dl.pctweaker.app/tweaky-driver/latest.json',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://pctweaker.app/tweaky-driver/#release-{version|.|-}',
	},
});
