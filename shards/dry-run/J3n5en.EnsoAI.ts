export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'J3n5en',
		repo: 'EnsoAI',
	},
	urls: [
		'https://github.com/J3n5en/EnsoAI/releases/download/v{version}/EnsoAI-Setup-{version}.exe',
	],
});
