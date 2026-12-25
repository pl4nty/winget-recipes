export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://cdn.console.gotoassist.com/dtc/G2AAgentDesktopConsole-x64.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://cdn.console.gotoassist.com/dtc/G2AAgentDesktopConsole-x86.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://cdn.console.gotoassist.com/dtc/G2AAgentDesktopConsole-x64.msi',
		header: 'etag',
	},
	replace: true,
});
