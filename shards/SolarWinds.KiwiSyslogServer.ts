export default defineShard({
	strategy: 'static',
	version: { source: 'display' },
	urls: [
		{
			url: 'https://www.solarwinds.com/downloads/SyslogServerFree.zip',
			nestedInstallerMatches: ['KiwiSyslogServer'],
		},
	],
	state: { source: 'value', value: '{version}' },
});
