export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/aburousan/hilbert-editor/releases/latest/download/latest.json',
	},
	releaseNotes: {
		source: 'github',
		owner: 'aburousan',
		repo: 'hilbert-editor',
		tag: 'tauri-v{version}',
	},
});
