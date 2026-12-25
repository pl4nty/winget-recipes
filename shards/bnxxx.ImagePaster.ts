export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bnxxx',
		repo: 'Image-Paster',
	},
	urls: [
		{
			url: 'https://github.com/bnxxx/Image-Paster/releases/download/{github.rawTag}/ClipboardPaster.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
