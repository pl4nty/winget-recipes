export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/sparkdown/sparkdown/releases/latest/download/latest.json',
	},
});
