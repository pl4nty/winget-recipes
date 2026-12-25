export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Muhammed87643',
		repo: 'Friday-Night-Funkin-Silent-Installer',
	},
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://github.com/Muhammed87643/Friday-Night-Funkin-Silent-Installer/releases/download/{github.rawTag}/Funkin.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
