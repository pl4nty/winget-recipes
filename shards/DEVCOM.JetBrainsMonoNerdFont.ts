export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DevelopersCommunity',
		repo: 'wix-JetBrainsMonoNF',
	},
	urls: [
		{
			url: 'https://github.com/DevelopersCommunity/wix-JetBrainsMonoNF/releases/download/{github.rawTag}/JetBrainsMono.msi',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
