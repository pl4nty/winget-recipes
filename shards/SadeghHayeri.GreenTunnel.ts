export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SadeghHayeri',
		repo: 'GreenTunnel',
	},
	urls: [
		{
			url: 'https://github.com/SadeghHayeri/GreenTunnel/releases/download/v{version}/GreenTunnel.Setup.{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
