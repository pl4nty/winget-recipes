export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dusrdev',
		repo: 'Seek',
	},
	urls: [
		'https://github.com/dusrdev/Seek/releases/download/{github.rawTag}/seek-win-arm64.exe',
		'https://github.com/dusrdev/Seek/releases/download/{github.rawTag}/seek-win-x64.exe',
	],
});
