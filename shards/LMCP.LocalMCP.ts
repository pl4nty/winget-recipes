export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'colibird-ai',
		repo: 'local-mcp-releases',
	},
	urls: ['https://download.local-mcp.com/winget/LMCP-Setup-{version}.exe'],
});
