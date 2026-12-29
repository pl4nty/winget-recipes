export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bellowsai',
		repo: 'bellows-releases',
	},
	urls: [
		'https://github.com/bellowsai/bellows-releases/releases/download/v{version}/Bellows-{version}-setup.exe',
	],
});
