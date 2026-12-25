export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.sftpgo.com/enterprise/changelog/',
		regex: /- v(?<release>\d+\.\d+)\.(?<year>\d{4})(?<day>\d{4})\b/i,
	},
	version: '{captures.release}.{captures.year}.{captures.day}',
	urls: [
		'https://download.sftpgo.com/windows/sftpgo_windows_v{captures.release}.{captures.year}{captures.day}_x86_64_onprem.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://docs.sftpgo.com/enterprise/changelog/',
	},
});
