export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Oliviaophia',
		repo: 'SmartTaskbar',
	},
	urls: [
		{
			url: 'https://github.com/Oliviaophia/SmartTaskbar/releases/download/{github.rawTag}/SmartTaskbar_Setup.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
