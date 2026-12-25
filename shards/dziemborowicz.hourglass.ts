export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dziemborowicz',
		repo: 'hourglass',
	},
	version: '{version}.0',
	urls: [
		{
			url: 'https://github.com/dziemborowicz/hourglass/releases/download/{github.rawTag}/HourglassInstaller.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
