export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'legendary-gl',
		repo: 'legendary',
	},
	urls: [
		'https://github.com/legendary-gl/legendary/releases/download/{version}/legendary_windows_x64.exe',
		'https://github.com/legendary-gl/legendary/releases/download/{version}/legendary_windows_arm64.exe',
	],
});
