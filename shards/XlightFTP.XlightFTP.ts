export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.xlightftpd.com/whatsnew.htm',
		regex: /<strong>(?<version>\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.xlightftpd.com/download/xlight.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
		'https://www.xlightftpd.com/download/xlight-x64.zip',
		{
			url: 'https://www.xlightftpd.com/download/setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.xlightftpd.com/download/setup32.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
		'https://www.xlightftpd.com/download/setup-x64.exe',
		'https://www.xlightftpd.com/download/setup64.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.xlightftpd.com/whatsnew.htm#:~:text={version}',
	},
	replace: true,
});
