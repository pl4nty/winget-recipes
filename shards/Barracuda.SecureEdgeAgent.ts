export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://d.barracuda.com/SEA/SecureEdgeAgent_3.1.0-78_x64.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://d.barracuda.com/SEA/SecureEdgeAgent_3.1.0-78_arm64.msi',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://documentation.campus.barracuda.com/wiki/spaces/SEPPI/pages/60457192/SecureEdge+Access+Agent',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
});
