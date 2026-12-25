export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xHybred',
		repo: 'NvidiaProfileInspectorRevamped',
	},
	urls: [
		{
			url: 'https://github.com/xHybred/NvidiaProfileInspectorRevamped/releases/download/v{version}/NVPI-R.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
