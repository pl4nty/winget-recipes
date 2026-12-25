export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Orbmu2k',
		repo: 'nvidiaProfileInspector',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		{
			url: 'https://github.com/Orbmu2k/nvidiaProfileInspector/releases/download/{github.rawTag}/nvidiaProfileInspector.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
