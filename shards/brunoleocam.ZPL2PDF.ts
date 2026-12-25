export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'brunoleocam',
		repo: 'ZPL2PDF',
	},
	urls: [
		'https://github.com/brunoleocam/ZPL2PDF/releases/download/{github.rawTag}/ZPL2PDF-Setup-{version}.exe',
	],
});
