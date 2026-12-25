export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gitea.com/api/v1/repos/gitea/gitea-mcp/releases/latest',
		path: 'tag_name',
	},
	urls: [
		'https://gitea.com/gitea/gitea-mcp/releases/download/v{version}/gitea-mcp_Windows_x86_64.zip',
		'https://gitea.com/gitea/gitea-mcp/releases/download/v{version}/gitea-mcp_Windows_i386.zip',
		'https://gitea.com/gitea/gitea-mcp/releases/download/v{version}/gitea-mcp_Windows_arm64.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://gitea.com/gitea/gitea-mcp/releases/tag/v{version}',
	},
});
