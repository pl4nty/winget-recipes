export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://downloads.stript.io/latest.json',
		platforms: ['windows-x86_64'],
	},
});
