export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jmrplens',
		repo: 'gitlab-mcp-server',
	},
	urls: [
		'https://github.com/jmrplens/gitlab-mcp-server/releases/download/v{version}/gitlab-mcp-server-windows-amd64.exe',
		'https://github.com/jmrplens/gitlab-mcp-server/releases/download/v{version}/gitlab-mcp-server-windows-arm64.exe',
	],
});
