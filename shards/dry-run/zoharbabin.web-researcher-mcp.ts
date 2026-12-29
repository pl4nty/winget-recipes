export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zoharbabin',
		repo: 'web-researcher-mcp',
	},
	urls: [
		'https://github.com/zoharbabin/web-researcher-mcp/releases/download/v{version}/web-researcher-mcp_{version}_windows_amd64.zip',
	],
});
