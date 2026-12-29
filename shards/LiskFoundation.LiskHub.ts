export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LiskHQ',
		repo: 'lisk-desktop',
	},
	urls: [
		'https://github.com/LiskHQ/lisk-desktop/releases/download/{github.rawTag}/lisk-win-ia32-{version}.exe',
		'https://github.com/LiskHQ/lisk-desktop/releases/download/{github.rawTag}/lisk-win-x64-{version}.exe',
	],
});
