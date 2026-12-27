export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.coreftp.com/server/',
		regex: /mini sftp server!.{0,200}Latest update \([^)]*ver (\d+(?:\.\d+)+)\)/is,
	},
	urls: [
		{
			url: 'https://www.coreftp.com/server/download/mini-sftp-server.x64.exe',
			overrides: { Architecture: 'x64' },
		},
		{
			url: 'https://www.coreftp.com/server/download/mini-sftp-server.exe',
			overrides: { Architecture: 'x86' },
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.coreftp.com/forums/viewtopic.php?t=4064705',
	},
});
