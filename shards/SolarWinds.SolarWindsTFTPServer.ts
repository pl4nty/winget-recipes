export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://downloads.solarwinds.com/solarwinds/Release/FreeTool/SolarWinds-TFTP-Server.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['SolarWinds-TFTP-Server.msi'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://downloads.solarwinds.com/solarwinds/Release/FreeTool/SolarWinds-TFTP-Server.zip',
		header: 'last-modified',
	},
	replace: true,
});
