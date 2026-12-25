export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'electron',
		repo: 'rcedit',
	},
	urls: [
		'https://github.com/electron/rcedit/releases/download/{github.rawTag}/rcedit-x86.exe',
		'https://github.com/electron/rcedit/releases/download/{github.rawTag}/rcedit-x64.exe',
	],
});
