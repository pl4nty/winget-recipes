export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Snesnopic',
		repo: 'img2tga',
	},
	urls: [
		'https://github.com/Snesnopic/img2tga/releases/download/v{version}/img2tga-windows-x64.zip',
		'https://github.com/Snesnopic/img2tga/releases/download/v{version}/img2tga-windows-x86.zip',
		{
			url: 'https://github.com/Snesnopic/img2tga/releases/download/v{version}/img2tga-windows-arm.zip',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
