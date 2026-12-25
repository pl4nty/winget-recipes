export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'utarn',
		repo: 'rus-zip',
	},
	urls: [
		{
			url: 'https://github.com/utarn/rus-zip/releases/download/v{version}/rus-zip-desktop_with_cli-{version}-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
