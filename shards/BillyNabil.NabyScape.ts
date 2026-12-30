export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BillyNabil',
		repo: 'nabyscape',
	},
	urls: [
		'https://github.com/BillyNabil/nabyscape/releases/download/v{version}/NabyScape-win-x64-Setup.exe',
		'https://github.com/BillyNabil/nabyscape/releases/download/v{version}/NabyScape-win-arm64-Setup.exe',
	],
});
