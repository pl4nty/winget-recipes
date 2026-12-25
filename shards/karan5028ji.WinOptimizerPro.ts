export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kxrn-gupta',
		repo: 'Win-Optimizer-Pro',
	},
	urls: [
		'https://github.com/kxrn-gupta/Win-Optimizer-Pro/releases/download/{github.rawTag}/Win-Optimizer-Pro_{version}_x64-setup.exe',
	],
});
