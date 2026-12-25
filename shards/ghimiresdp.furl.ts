export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ghimiresdp',
		repo: 'furl-cli',
	},
	urls: [
		'https://github.com/ghimiresdp/furl-cli/releases/download/{github.rawTag}/furl-v{version}-windows-x86_64.zip',
	],
});
