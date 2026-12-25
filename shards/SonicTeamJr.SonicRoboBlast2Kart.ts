export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'STJr',
		repo: 'Kart-Public',
	},
	urls: [
		'https://github.com/STJr/Kart-Public/releases/download/{github.rawTag}/srb2kart-v{version|.|}-Installer.exe',
	],
});
