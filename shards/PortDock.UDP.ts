export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'portdock',
		repo: 'PortDock',
	},
	urls: [
		{
			url: 'https://github.com/portdock/PortDock/releases/download/v{version}/PortDock-UDP-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
