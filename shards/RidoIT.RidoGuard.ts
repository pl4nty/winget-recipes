export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ridocompany',
		repo: 'ridoguard-releases',
	},
	urls: [
		'https://github.com/Ridocompany/ridoguard-releases/releases/download/v{version}/RidoGuard-Setup-{version}.exe',
		'https://github.com/Ridocompany/ridoguard-releases/releases/download/v{version}/RidoGuard-Portable-{version}.zip',
	],
});
