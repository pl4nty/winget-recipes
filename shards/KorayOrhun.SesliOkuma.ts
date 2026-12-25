export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'korayorhun',
		repo: 'SesliOkuma',
	},
	urls: [
		{
			url: 'https://github.com/korayorhun/SesliOkuma/releases/download/{github.rawTag}/SesliOkuma-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
