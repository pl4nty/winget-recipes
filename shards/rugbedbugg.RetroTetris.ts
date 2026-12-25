export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rugbedbugg',
		repo: 'Retro-Tetris',
	},
	urls: [
		'https://github.com/rugbedbugg/Retro-Tetris/releases/download/v{version}/retro-tetris.exe',
	],
});
