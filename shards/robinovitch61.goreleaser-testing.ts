export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'robinovitch61',
		repo: 'goreleaser-testing',
	},
	urls: [
		'https://github.com/robinovitch61/goreleaser-testing/releases/download/{github.rawTag}/goreleaser-testing_{version}_Windows_i386.zip',
		'https://github.com/robinovitch61/goreleaser-testing/releases/download/{github.rawTag}/goreleaser-testing_{version}_Windows_x86_64.zip',
		'https://github.com/robinovitch61/goreleaser-testing/releases/download/{github.rawTag}/goreleaser-testing_{version}_Windows_arm64.zip',
	],
});
