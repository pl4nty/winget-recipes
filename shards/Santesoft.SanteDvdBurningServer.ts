export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.santesoft.com/downloads.html',
		regex: /win\/sante-dvd-burning-server\/download\.html">Download version (\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.santesoft.com/files/win/sante_dvd_burning_server.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['sante_dvd_burning_server.exe'],
		},
	],
});
