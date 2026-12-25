export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'winsiderss',
		repo: 'si-builds',
	},
	urls: [
		{
			url: 'https://github.com/winsiderss/si-builds/releases/download/{version}/systeminformer-build-release-setup.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
