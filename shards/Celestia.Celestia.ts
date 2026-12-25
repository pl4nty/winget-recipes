export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CelestiaProject',
		repo: 'Celestia',
	},
	urls: [
		'https://github.com/CelestiaProject/Celestia/releases/download/{github.rawTag}/celestia-{version}.exe',
	],
});
