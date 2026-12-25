export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'goreleaser',
		repo: 'mcp',
	},
	urls: [
		'https://github.com/goreleaser/mcp/releases/download/v{version}/goreleaser-mcp_Windows_x86_64.zip',
		'https://github.com/goreleaser/mcp/releases/download/v{version}/goreleaser-mcp_Windows_i386.zip',
		'https://github.com/goreleaser/mcp/releases/download/v{version}/goreleaser-mcp_Windows_arm64.zip',
	],
});
