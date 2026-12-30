export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'adamtheturtle',
		repo: 'doccmd',
	},
	urls: [
		'https://github.com/adamtheturtle/doccmd/releases/download/{github.rawTag}/doccmd-windows.exe',
	],
});
