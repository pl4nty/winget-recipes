export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Smoke-Cloud',
		repo: 'fdspp',
	},
	urls: [
		{
			url: 'https://github.com/Smoke-Cloud/fdspp/releases/download/{github.rawTag}/FdsPpInstaller.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
