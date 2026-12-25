export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/Kilerd/anystorage-release/releases/latest/download/latest.json',
	},
	releaseNotes: {
		source: 'github',
		owner: 'Kilerd',
		repo: 'anystorage-release',
		tag: 'v{version}',
	},
});
