export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fluxzero-io',
		repo: 'fluxzero-cli',
	},
	urls: [
		'https://github.com/fluxzero-io/fluxzero-cli/releases/download/{version}/flux-windows-amd64.zip',
	],
});
