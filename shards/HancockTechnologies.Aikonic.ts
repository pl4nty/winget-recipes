export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://aikonic.app/download/latest.json',
	},
	urls: ['https://aikonic.app/download/Aikonic_{version}_x64_en-US.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://aikonic.app/roadmap/',
	},
});
