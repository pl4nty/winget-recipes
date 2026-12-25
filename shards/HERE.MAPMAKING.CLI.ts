export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'heremaps',
		repo: 'homebrew-map-making-cli',
	},
	urls: [
		'https://github.com/heremaps/homebrew-map-making-cli/releases/download/{github.rawTag}/maps_cli_2.13-{version}-installer.msi',
	],
});
