export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zephiowl',
		repo: 'Valorant-Randomizer',
	},
	urls: [
		{
			url: 'https://github.com/zephiowl/Valorant-Randomizer/releases/download/{github.rawTag}/INSTALLER_ValorantRandomizer_{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
