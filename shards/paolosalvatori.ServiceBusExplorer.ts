export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'paolosalvatori',
		repo: 'ServiceBusExplorer',
	},
	urls: [
		{
			url: 'https://github.com/paolosalvatori/ServiceBusExplorer/releases/download/{github.rawTag}/ServiceBusExplorer-{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
