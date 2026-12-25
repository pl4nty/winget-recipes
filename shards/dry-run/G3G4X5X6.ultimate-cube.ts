export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'G3G4X5X6',
		repo: 'ultimate-cube',
	},
	urls: [
		'https://github.com/G3G4X5X6/ultimate-cube/releases/download/v{version}/ultimatecube_setup.exe',
	],
});
