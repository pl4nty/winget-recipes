export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Abdenasser',
		repo: 'neohtop',
	},
	urls: [
		'https://github.com/Abdenasser/neohtop/releases/download/{github.rawTag}/NeoHtop_{version}_x64-setup.exe',
	],
});
