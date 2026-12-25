export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'adamtheturtle',
		repo: 'literalizer-cli',
	},
	urls: [
		'https://github.com/adamtheturtle/literalizer-cli/releases/download/{version}/literalize-windows.exe',
	],
});
