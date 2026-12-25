export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AariyJP',
		repo: 'prime-video-adfree',
	},
	urls: [
		'https://github.com/AariyJP/prime-video-adfree/releases/download/{github.rawTag}/prime-video-tauri_x64-setup.exe',
	],
});
