export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/keskiyo/KesVio/releases/latest/download/latest.json',
	},
	releaseNotes: {
		source: 'github',
		owner: 'keskiyo',
		repo: 'KesVio',
		tag: 'v{version}',
	},
});
