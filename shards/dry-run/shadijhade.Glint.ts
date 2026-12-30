export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/shadijhade/glint/releases/latest/download/latest.json',
	},
	releaseNotes: {
		source: 'github',
		owner: 'shadijhade',
		repo: 'glint',
		tag: 'v{version}',
	},
});
