export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CatalystDevOrg',
		repo: 'Catalyst',
	},
	urls: [
		{
			url: 'https://github.com/CatalystDevOrg/Catalyst/releases/download/{github.rawTag}/catalyst-Setup-{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
