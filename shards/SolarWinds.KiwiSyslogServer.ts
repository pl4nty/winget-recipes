export default defineShard({
	strategy: 'static',
	version: { source: 'display' },
	urls: [
		{
			url: 'https://www.solarwinds.com/downloads/SyslogServerFree.zip',
			nestedInstallerMatches: [/KiwiSyslogServer.*\.exe$/],
		},
	],
	state: { source: 'value', value: '{version}' },
});
