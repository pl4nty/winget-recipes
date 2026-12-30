export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'goreleaser',
		repo: 'goreleaser',
	},
	urls: [
		'https://github.com/goreleaser/goreleaser/releases/download/v{version}/goreleaser_Windows_i386.zip',
		'https://github.com/goreleaser/goreleaser/releases/download/v{version}/goreleaser_Windows_x86_64.zip',
		'https://github.com/goreleaser/goreleaser/releases/download/v{version}/goreleaser_Windows_arm64.zip',
	],
});
