export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'UnderminersTeam',
		repo: 'UndertaleModTool',
	},
	urls: [
		{
			url: 'https://github.com/UnderminersTeam/UndertaleModTool/releases/download/{github.rawTag}/UndertaleModTool_v{version}-Windows.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
