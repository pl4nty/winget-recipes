export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/rozsazoltan/messenger/releases/latest/download/latest.json',
	},
	releaseNotes: {
		source: 'github',
		owner: 'rozsazoltan',
		repo: 'messenger',
		tag: 'v{version}',
	},
});
