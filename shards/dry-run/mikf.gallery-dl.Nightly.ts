export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gdl-org',
		repo: 'builds',
	},
	urls: [
		'https://github.com/gdl-org/builds/releases/download/{version}/gallery-dl_windows_x86.exe',
		'https://github.com/gdl-org/builds/releases/download/{version}/gallery-dl_windows.exe',
	],
});
