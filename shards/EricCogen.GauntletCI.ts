export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EricCogen',
		repo: 'GauntletCI',
	},
	urls: [
		'https://github.com/EricCogen/GauntletCI/releases/download/{github.rawTag}/gauntletci-win-arm64-{version}.zip',
		'https://github.com/EricCogen/GauntletCI/releases/download/{github.rawTag}/gauntletci-win-x64-{version}.zip',
	],
});
