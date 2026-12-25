export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tth05',
		repo: 'reverything',
	},
	urls: [
		'https://github.com/tth05/reverything/releases/download/v{version}/reverything-setup-{version}.exe',
	],
});
