export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ssesetup.com/download.html',
		regex: /EZSignIt(?<version>(?<major>\d+)(?<minor>\d))\.exe/i,
	},
	version: '{captures.major}.{captures.minor}',
	urls: [
		{
			url: 'https://www.ssesetup.com/downloads/EZSignIt{captures.version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.ssesetup.com/downloads/EZSignIt{captures.version}noinstall.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.ssesetup.com/download.html',
	},
});
