export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aamitn',
		repo: 'simc',
	},
	urls: [
		{
			url: 'https://github.com/aamitn/simc/releases/download/{github.rawTag}/SimC.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
