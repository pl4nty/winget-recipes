export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'epatels',
		repo: 'ck-image-pdf-reducer',
	},
	urls: [
		{
			url: 'https://github.com/epatels/ck-image-pdf-reducer/releases/download/{github.rawTag}/CKImagePDFReducerSetup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
