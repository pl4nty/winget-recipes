export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://imagesort.org/',
		regex:
			/https:\/\/github\.com\/Lolle2000la\/Image\-Sort\/releases\/download\/v(\d+(?:\.\d+)+)\/ImageSort\.x86\.msi/i,
	},
	version: '{version}.0',
	urls: [
		{
			url: 'https://github.com/Lolle2000la/Image-Sort/releases/download/v{version}/ImageSort.x86.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://github.com/Lolle2000la/Image-Sort/releases/download/v{version}/ImageSort.x64.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/Lolle2000la/Image-Sort/releases/download/v{version}/ImageSort.ARM64.msi',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
