export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/ThembaTman0/apex-download-manager-releases/releases/latest/download/latest.json',
	},
	releaseNotes: {
		source: 'github',
		owner: 'ThembaTman0',
		repo: 'apex-download-manager-releases',
		tag: 'v{version}',
	},
});
