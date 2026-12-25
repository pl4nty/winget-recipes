export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bpbp-boop',
		repo: 'pingrank-cli',
	},
	urls: [
		'https://github.com/bpbp-boop/pingrank-cli/releases/download/v{version}/pingrank.gg-{version}-x64.msi',
	],
});
