export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AdamAnomatik',
		repo: 'Simpltask-Releases',
	},
	version: '{version}.0',
	urls: [
		{
			url: 'https://github.com/AdamAnomatik/Simpltask-Releases/releases/download/{github.rawTag}/Simpltask-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
