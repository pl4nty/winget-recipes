export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/amys94fr/Snap2Link/releases/latest/download/latest.json',
	},
	releaseNotes: {
		source: 'github',
		owner: 'amys94fr',
		repo: 'Snap2Link',
		tag: 'v{version}',
	},
});
