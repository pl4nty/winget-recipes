export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'winsiderss',
		repo: 'systeminformer',
	},
	urls: [
		{
			url: 'https://github.com/winsiderss/systeminformer/releases/download/v{version}/systeminformer-{version}-release-setup.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
