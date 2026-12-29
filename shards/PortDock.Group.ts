function portDock(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'portdock',
			repo: 'PortDock',
		},
		urls: [
			{
				url: `https://github.com/portdock/PortDock/releases/download/v{version}/PortDock-${file}-setup.exe`,
				overrides: {
					Architecture: 'x64',
				},
			},
		],
	});
}

export default {
	'PortDock.Simulator': portDock('Simulator'),
	'PortDock.UDP': portDock('UDP'),
};
