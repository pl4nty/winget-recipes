export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nzbgetcom',
		repo: 'nzbget',
	},
	urls: [
		{
			url: 'https://github.com/nzbgetcom/nzbget/releases/download/{github.rawTag}/nzbget-{version}-bin-windows-setup.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
