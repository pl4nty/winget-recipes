export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'heremaps',
		repo: 'homebrew-olp-cli',
	},
	urls: [
		'https://github.com/heremaps/homebrew-olp-cli/releases/download/{github.rawTag}/cli_2.13-{version}-installer.msi',
	],
});
