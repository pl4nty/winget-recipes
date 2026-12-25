export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'testsmith-io',
		repo: 'api-spector',
	},
	urls: [
		'https://github.com/testsmith-io/api-spector/releases/download/{version}/API-Spector-Setup-{version}.exe',
	],
});
