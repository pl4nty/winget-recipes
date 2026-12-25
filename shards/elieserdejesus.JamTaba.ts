export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'elieserdejesus',
		repo: 'JamTaba',
	},
	urls: [
		'https://github.com/elieserdejesus/JamTaba/releases/download/{github.rawTag}/Jamtaba.2.32.bits.installer.exe',
		{
			url: 'https://github.com/elieserdejesus/JamTaba/releases/download/{github.rawTag}/Jamtaba.2.64.bits.installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
