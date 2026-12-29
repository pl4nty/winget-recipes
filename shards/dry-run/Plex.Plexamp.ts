export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://plexamp.plex.tv/desktop/tauri-update.json',
	},
});
