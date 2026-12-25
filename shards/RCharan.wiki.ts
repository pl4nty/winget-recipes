export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'charanravi-online',
		repo: 'wiki',
	},
	urls: [
		{
			url: 'https://github.com/charanravi-online/wiki/releases/download/{github.rawTag}/install_wiki.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
