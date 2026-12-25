export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KlowdfurrRad',
		repo: 'TrayAuth',
	},
	urls: [
		'https://github.com/KlowdfurrRad/TrayAuth/releases/download/{github.rawTag}/TrayAuth-Setup-{version}.exe',
	],
});
