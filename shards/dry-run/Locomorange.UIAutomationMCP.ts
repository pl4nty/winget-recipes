export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'locomorange',
		repo: 'uiautomation-mcp',
	},
	urls: [
		'https://github.com/locomorange/uiautomation-mcp/releases/download/v{version}/UIAutomationMCP-v{version}-win-x64.zip',
		'https://github.com/locomorange/uiautomation-mcp/releases/download/v{version}/UIAutomationMCP-v{version}-win-arm64.zip',
	],
});
