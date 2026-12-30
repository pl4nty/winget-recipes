export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'CodingWonders',
		repo: 'DISMTools',
	},
	urls: [
		{
			url: 'https://github.com/CodingWonders/DISMTools/releases/download/{github.rawTag}/dt_setup.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
