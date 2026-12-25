export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ItayCohen-Prog',
		repo: 'CodexWinBar',
	},
	urls: [
		'https://github.com/ItayCohen-Prog/CodexWinBar/releases/download/{github.rawTag}/CodexWinBar-win-Setup.exe',
	],
});
