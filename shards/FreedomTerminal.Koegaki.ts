export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vishutdhar',
		repo: 'koegaki-releases',
		method: 'api-sort',
	},
	urls: [
		{
			url: 'https://github.com/vishutdhar/koegaki-releases/releases/download/{github.rawTag}/Koegaki-{version}-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
