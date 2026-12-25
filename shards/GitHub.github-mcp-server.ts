export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'github',
		repo: 'github-mcp-server',
	},
	urls: [
		'https://github.com/github/github-mcp-server/releases/download/{github.rawTag}/github-mcp-server_Windows_arm64.zip',
		'https://github.com/github/github-mcp-server/releases/download/{github.rawTag}/github-mcp-server_Windows_i386.zip',
		'https://github.com/github/github-mcp-server/releases/download/{github.rawTag}/github-mcp-server_Windows_x86_64.zip',
	],
});
