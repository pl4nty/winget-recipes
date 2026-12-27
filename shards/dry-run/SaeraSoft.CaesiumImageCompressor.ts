export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Lymphatus',
		repo: 'caesium-image-compressor',
	},
	urls: [
		{
			url: 'https://github.com/Lymphatus/caesium-image-compressor/releases/download/v{version}/caesium-image-compressor-{version}-win-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/Lymphatus/caesium-image-compressor/releases/download/v{version}/caesium-image-compressor-{version}-win-portable.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
