export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'winsiderss',
		repo: 'si-builds',
	},
	urls: [
		{
			url: 'https://github.com/winsiderss/si-builds/releases/download/{github.rawTag}/systeminformer-build-canary-setup.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
