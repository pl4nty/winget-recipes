export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/OpenListTeam/OpenList-Desktop/releases/latest/download/latest.json',
	},
	releaseNotes: {
		source: 'github',
		owner: 'OpenListTeam',
		repo: 'OpenList-Desktop',
		tag: 'v{version}',
	},
});
