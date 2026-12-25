export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chinny-labs',
		repo: 'phomv',
	},
	urls: [
		'https://github.com/chinny-labs/phomv/releases/download/v{version}/phomv-{version}-windows-amd64.zip',
	],
});
