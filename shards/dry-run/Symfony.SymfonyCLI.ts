export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'symfony-cli',
		repo: 'symfony-cli',
	},
	urls: [
		'https://github.com/symfony-cli/symfony-cli/releases/download/v{version}/symfony-cli_windows_amd64.zip',
		'https://github.com/symfony-cli/symfony-cli/releases/download/v{version}/symfony-cli_windows_386.zip',
	],
});
