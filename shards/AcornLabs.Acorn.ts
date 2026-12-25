export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'acorn-io',
		repo: 'runtime',
	},
	urls: [
		'https://github.com/acorn-io/runtime/releases/download/{github.rawTag}/acorn-{github.rawTag}-windows-amd64.zip',
	],
});
