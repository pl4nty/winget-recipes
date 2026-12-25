export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'achannarasappa',
		repo: 'ticker',
	},
	urls: [
		'https://github.com/achannarasappa/ticker/releases/download/v{version}/ticker-{version}-windows-amd64.zip',
	],
});
