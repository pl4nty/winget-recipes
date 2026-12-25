export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'blackwell-systems',
		repo: 'agent-lsp',
	},
	urls: [
		'https://github.com/blackwell-systems/agent-lsp/releases/download/v{version}/agent-lsp_windows_amd64.zip',
		'https://github.com/blackwell-systems/agent-lsp/releases/download/v{version}/agent-lsp_windows_arm64.zip',
	],
});
