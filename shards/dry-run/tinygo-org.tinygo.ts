export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tinygo-org',
		repo: 'tinygo',
	},
	urls: [
		'https://github.com/tinygo-org/tinygo/releases/download/v{version}/tinygo{version}.windows-amd64.zip',
	],
});
