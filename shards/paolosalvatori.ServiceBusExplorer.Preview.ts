export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'paolosalvatori',
		repo: 'ServiceBusExplorer',
		method: 'api-list',
		kind: 'prerelease',
		tagRegex: /-preview$/,
	},
	urls: [
		{
			url: 'https://github.com/paolosalvatori/ServiceBusExplorer/releases/download/{github.rawTag}/ServiceBusExplorer-{github.rawTag}.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
