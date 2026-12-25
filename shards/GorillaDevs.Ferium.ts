export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gorilla-devs',
		repo: 'ferium',
	},
	urls: [
		{
			url: 'https://github.com/gorilla-devs/ferium/releases/download/{github.rawTag}/ferium-windows-msvc.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
