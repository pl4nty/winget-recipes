export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ciryanna',
		repo: 'Capto',
	},
	urls: [
		'https://github.com/Ciryanna/Capto/releases/download/{github.rawTag}/Capto_{version}_arm64-setup.exe',
		'https://github.com/Ciryanna/Capto/releases/download/{github.rawTag}/Capto_{version}_x64-setup.exe',
	],
});
