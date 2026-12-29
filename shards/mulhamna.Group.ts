export default {
	'mulhamna.jirac': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'mulhamna',
			repo: 'jira-commands',
		},
		urls: [
			{
				url: 'https://github.com/mulhamna/jira-commands/releases/download/v{version}/jirac-windows-x86_64.zip',
				nestedInstallerMatches: ['jirac-windows-x86_64.exe'],
			},
			{
				url: 'https://github.com/mulhamna/jira-commands/releases/download/v{version}/jirac-windows-aarch64.zip',
				nestedInstallerMatches: ['jirac-windows-aarch64.exe'],
			},
		],
	}),
	'mulhamna.jirac-mcp': defineShard({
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
	}),
};
