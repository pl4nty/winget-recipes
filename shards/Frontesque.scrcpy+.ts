export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Frontesque',
		repo: 'scrcpy-plus',
	},
	urls: [
		'https://github.com/Frontesque/scrcpy-plus/releases/download/{github.rawTag}/scrcpy-plus_{version}_x64-setup.exe',
	],
});
