export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'knst0',
		repo: 'reveal',
	},
	urls: [
		'https://github.com/knst0/reveal/releases/download/v{version}/reveal-setup.exe',
	],
});
