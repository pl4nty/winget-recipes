export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/HarjjotSinghh/helicon/releases/latest/download/latest.json',
	},
	releaseNotes: {
		source: 'github',
		owner: 'HarjjotSinghh',
		repo: 'helicon',
		tag: 'v{version}',
	},
});
