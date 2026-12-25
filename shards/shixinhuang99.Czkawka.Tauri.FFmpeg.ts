export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shixinhuang99',
		repo: 'czkawka-tauri',
	},
	urls: [
		'https://github.com/shixinhuang99/czkawka-tauri/releases/download/{version}/CzkawkaTauri_{version}_x64-setup-ffmpeg.exe',
	],
});
