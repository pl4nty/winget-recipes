export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DeskRelief',
		repo: 'SitHealthy',
	},
	urls: [
		'https://github.com/DeskRelief/SitHealthy/releases/download/{github.rawTag}/sithealthy-setup-{version}.exe',
	],
});
