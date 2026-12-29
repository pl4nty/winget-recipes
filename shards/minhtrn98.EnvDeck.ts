export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'minhtrn98',
		repo: 'envdeck',
	},
	urls: [
		'https://github.com/minhtrn98/envdeck/releases/download/v{version}/EnvDeck-{version}-win-x64-setup.exe',
		'https://github.com/minhtrn98/envdeck/releases/download/v{version}/EnvDeck-{version}-win-arm64-setup.exe',
	],
});
