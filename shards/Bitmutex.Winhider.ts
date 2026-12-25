export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aamitn',
		repo: 'winhider',
	},
	urls: [
		{
			url: 'https://github.com/aamitn/winhider/releases/download/{github.rawTag}/WinhiderInstaller.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
