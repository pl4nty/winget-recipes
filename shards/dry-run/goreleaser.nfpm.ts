export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'goreleaser',
		repo: 'nfpm',
	},
	urls: [
		'https://github.com/goreleaser/nfpm/releases/download/v{version}/nfpm_{version}_Windows_arm64.zip',
		'https://github.com/goreleaser/nfpm/releases/download/v{version}/nfpm_{version}_Windows_x86_64.zip',
	],
});
