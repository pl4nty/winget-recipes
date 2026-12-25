export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'portx-labs',
		repo: 'ptx-cli',
	},
	urls: [
		'https://github.com/portx-labs/ptx-cli/releases/download/v{version}/ptx-cli-windows-amd64.zip',
		'https://github.com/portx-labs/ptx-cli/releases/download/v{version}/ptx-cli-windows-arm64.zip',
	],
});
