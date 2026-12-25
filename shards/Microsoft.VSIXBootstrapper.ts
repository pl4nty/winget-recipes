export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'vsixbootstrapper',
	},
	urls: [
		{
			url: 'https://github.com/microsoft/vsixbootstrapper/releases/download/{version}/VSIXBootstrapper.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
