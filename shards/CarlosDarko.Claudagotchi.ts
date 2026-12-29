export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CarlosDarko',
		repo: 'claudagotchi',
	},
	urls: [
		'https://github.com/CarlosDarko/claudagotchi/releases/download/v{version}/Claudagotchi-windows-x64-setup.exe',
	],
});
