export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'windosx',
		repo: 'zentao-cli',
	},
	urls: [
		'https://github.com/windosx/zentao-cli/releases/download/v{version}/zentao-cli-{version}-windows-arm64.zip',
		'https://github.com/windosx/zentao-cli/releases/download/v{version}/zentao-cli-{version}-windows-amd64.zip',
	],
});
