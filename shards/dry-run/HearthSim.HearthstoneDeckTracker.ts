export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HearthSim',
		repo: 'HDT-Releases',
	},
	urls: [
		{
			url: 'https://github.com/HearthSim/HDT-Releases/releases/download/v{version}/HDT-Installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
