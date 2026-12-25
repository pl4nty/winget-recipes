export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mulhamna',
		repo: 'jira-commands',
		method: 'api-list',
		tagRegex: /^jira-mcp-v/,
	},
	urls: [
		'https://github.com/mulhamna/jira-commands/releases/download/{github.rawTag}/jirac-mcp-windows-x86_64.zip',
		{
			url: 'https://github.com/mulhamna/jira-commands/releases/download/{github.rawTag}/jirac-mcp-windows-aarch64.zip',
			overrides: {
				Architecture: 'arm64',
			},
			nestedInstallerMatches: ['jirac-mcp-windows-aarch64.exe'],
		},
	],
});
