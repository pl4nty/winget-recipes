export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'VoidGriefedTeam',
		repo: 'Hyper-Photon',
	},
	urls: [
		{
			url: 'https://github.com/VoidGriefedTeam/Hyper-Photon/releases/download/v{version}/WaveSetup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
