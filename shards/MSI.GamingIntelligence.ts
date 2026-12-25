export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://download.msi.com/uti_exe/monitor/Gaming-Intelligence-x64.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['setup.exe'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://download-2.msi.com/uti_exe/monitor/Gaming-Intelligence-x64.zip',
		header: 'etag',
	},
	replace: true,
});
