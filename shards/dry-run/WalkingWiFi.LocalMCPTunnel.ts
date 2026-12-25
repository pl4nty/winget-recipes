export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'walkingwifi28',
		repo: 'local-mcp-tunnel-win',
	},
	urls: [
		'https://github.com/walkingwifi28/local-mcp-tunnel-win/releases/download/v{version}/Local-MCP-Tunnel-{version}-win-x64-setup.exe',
	],
});
