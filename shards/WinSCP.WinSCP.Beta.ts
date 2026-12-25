export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'winscp',
		file: 'WinSCP-{version}.beta-Setup.exe',
	},
	version: '{version}.beta',
	urls: [
		'https://sourceforge.net/projects/winscp/files/WinSCP/{version}%20beta/WinSCP-{version}.beta-Setup.exe/download',
		'https://sourceforge.net/projects/winscp/files/WinSCP/{version}%20beta/WinSCP-{version}.beta.msi/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://winscp.net/eng/docs/history#{version}',
	},
});
