export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'extism',
		repo: 'cli',
	},
	urls: [
		'https://github.com/extism/cli/releases/download/{github.rawTag}/extism-v{version}-windows-amd64.zip',
	],
});
