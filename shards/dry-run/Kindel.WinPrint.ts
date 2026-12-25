export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tig',
		repo: 'winprint',
	},
	urls: [
		'https://github.com/tig/winprint/releases/download/v{version}/Kindel.WinPrint-win-x64-Setup.exe',
	],
});
