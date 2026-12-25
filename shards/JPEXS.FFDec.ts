export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jindrapetrik',
		repo: 'jpexs-decompiler',
		tagRegex: /^v?ersion/,
	},
	urls: [
		{
			url: 'https://github.com/jindrapetrik/jpexs-decompiler/releases/download/{github.rawTag}/ffdec_{version}.msi',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
