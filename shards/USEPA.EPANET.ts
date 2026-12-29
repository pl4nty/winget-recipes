export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'USEPA',
		repo: 'EPANET2.2',
	},
	urls: [
		{
			url: 'https://github.com/USEPA/EPANET2.2/releases/download/{github.rawTag}/epanet2.2_setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
