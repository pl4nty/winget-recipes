export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/lemueldls/mnemo/releases/latest/download/latest.json',
	},
	releaseNotes: {
		source: 'github',
		owner: 'lemueldls',
		repo: 'mnemo',
		tag: 'mnemo-v{version}',
	},
});
