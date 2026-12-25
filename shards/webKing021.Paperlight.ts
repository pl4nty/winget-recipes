export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/webKing021/paperlight/releases/latest/download/latest.json',
	},
	releaseNotes: {
		source: 'github',
		owner: 'webKing021',
		repo: 'paperlight',
		tag: 'v{version}',
	},
});
