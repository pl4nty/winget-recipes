export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'faratech',
		repo: 'fwdslash',
	},
	urls: [
		'https://github.com/faratech/fwdslash/releases/download/v{version}/fwdslash-{version}.0-x64.msix',
		'https://github.com/faratech/fwdslash/releases/download/v{version}/fwdslash-{version}.0-arm64.msix',
	],
});
