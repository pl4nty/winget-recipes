export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dyokto',
		repo: 'y509',
	},
	urls: [
		'https://github.com/dyokto/y509/releases/download/{github.rawTag}/y509-{version}-windows-amd64.zip',
		'https://github.com/dyokto/y509/releases/download/{github.rawTag}/y509-{version}-windows-arm64.zip',
	],
});
