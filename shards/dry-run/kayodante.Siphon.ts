export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kayodante',
		repo: 'Win-siphonClaudeUsage',
	},
	urls: [
		{
			url: 'https://github.com/kayodante/Win-siphonClaudeUsage/releases/download/{github.rawTag}/Siphon.Setup.{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
