export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'agalwood',
		repo: 'Motrix',
	},
	urls: [
		{
			url: 'https://github.com/agalwood/Motrix/releases/download/{github.rawTag}/Motrix-Setup-{version}.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
		'https://github.com/agalwood/Motrix/releases/download/{github.rawTag}/Motrix-Setup-{version}-arm64.exe',
	],
});
