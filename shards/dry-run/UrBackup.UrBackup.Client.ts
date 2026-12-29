export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.urbackup.org/download.html',
		regex: /(?<version>\d+(?:\.\d+)+)\/UrBackup%20Client%(?<build>[\d._]+)\.exe/i,
	},
	urls: [
		'https://hndl.urbackup.org/Client/{version}/UrBackup%20Client%{captures.build}.exe',
		'https://hndl.urbackup.org/Client/{version}/UrBackup%20Client%{captures.build}(x64).msi',
	],
});
