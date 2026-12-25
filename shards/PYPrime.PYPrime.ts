export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'mbntr',
		repo: 'PYPrime-2.x',
		method: 'api-sort',
	},
	urls: [
		{
			url: 'https://github.com/mbntr/PYPrime-2.x/releases/download/{github.rawTag}/PYPrime.{github.rawTag}.Installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
