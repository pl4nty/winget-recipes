export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/deadlock-mod-manager/deadlock-mod-manager/releases/latest/download/latest.json',
	},
	releaseNotes: {
		source: 'github',
		owner: 'deadlock-mod-manager',
		repo: 'deadlock-mod-manager',
		tag: 'v{version}',
	},
});
