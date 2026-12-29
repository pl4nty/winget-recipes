export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'portdock',
		repo: 'PortDock',
	},
	urls: [
		'https://github.com/portdock/PortDock/releases/download/v{version}/PortDock-Hardware-Tester-setup.exe',
	],
});
