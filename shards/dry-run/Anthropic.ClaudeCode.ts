export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://downloads.claude.ai/claude-code-releases/latest',
		regex: /^\s*(\d+\.\d+\.\d+)/i,
	},
	urls: [
		{
			url: 'https://downloads.claude.ai/claude-code-releases/{version}/win32-x64/claude.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://downloads.claude.ai/claude-code-releases/{version}/win32-arm64/claude.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md',
	},
});
