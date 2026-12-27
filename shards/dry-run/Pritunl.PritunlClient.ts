export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pritunl',
		repo: 'pritunl-client',
	},
	urls: [
		{
			url: 'https://github.com/pritunl/pritunl-client/releases/download/{version}/Pritunl.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
