export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mhogomchungu',
		repo: 'sirikali',
	},
	urls: [
		'https://github.com/mhogomchungu/sirikali/releases/download/{github.rawTag}/SiriKaliQt5-{version}.setup.exe',
		{
			url: 'https://github.com/mhogomchungu/sirikali/releases/download/{github.rawTag}/SiriKaliQt6-{version}.setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
