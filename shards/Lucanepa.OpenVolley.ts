export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/Lucanepa/openvolley/releases/latest/download/latest.json',
	},
	releaseNotes: {
		source: 'github',
		owner: 'Lucanepa',
		repo: 'openvolley',
		tag: 'desktop-v{version}',
	},
});
