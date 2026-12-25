export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://download.withsecure.com/PSB/latest/ElementsAgentOfflineInstaller.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://download.withsecure.com/PSB/latest/ElementsAgentOfflineInstaller.msi',
		header: 'last-modified',
	},
	replace: true,
});
