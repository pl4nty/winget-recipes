export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MatsuriDayo',
		repo: 'nekoray',
	},
	urls: [
		{
			url: 'https://github.com/MatsuriDayo/nekoray/releases/download/{github.rawTag}/nekoray-{version}-2024-12-12-windows64.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
