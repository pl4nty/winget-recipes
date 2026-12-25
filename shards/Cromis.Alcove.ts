export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/izkac/alcove/releases/latest/download/latest.json',
	},
	releaseNotes: {
		source: 'github',
		owner: 'izkac',
		repo: 'alcove',
		tag: 'v{version}',
	},
});
