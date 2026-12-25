export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'larksuite',
		repo: 'cli',
	},
	urls: [
		'https://github.com/larksuite/cli/releases/download/v{version}/lark-cli-{version}-windows-amd64.zip',
		'https://github.com/larksuite/cli/releases/download/v{version}/lark-cli-{version}-windows-arm64.zip',
	],
});
