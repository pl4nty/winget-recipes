export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nesszer',
		repo: 'Win-CodexBar',
	},
	urls: [
		'https://github.com/nesszer/Win-CodexBar/releases/download/{github.rawTag}/CodexBar-{version}-Setup.exe',
	],
});
