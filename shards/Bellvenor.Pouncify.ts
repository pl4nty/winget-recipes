export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bellvenor',
		repo: 'pouncify-releases',
	},
	urls: [
		'https://github.com/bellvenor/pouncify-releases/releases/download/v{version}/Pouncify-Setup-{version}.exe',
	],
});
