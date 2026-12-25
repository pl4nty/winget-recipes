export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/jely2002/youtube-dl-gui/releases/latest/download/latest.json',
	},
	releaseNotes: {
		source: 'github',
		owner: 'jely2002',
		repo: 'youtube-dl-gui',
		tag: 'app-v{version}',
	},
});
