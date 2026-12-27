export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Nisonxi',
		repo: 'PowerDoze_releases',
	},
	urls: [
		{
			url: 'https://github.com/Nisonxi/PowerDoze_releases/releases/download/v{version}/PowerDoze_Setup_v{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
