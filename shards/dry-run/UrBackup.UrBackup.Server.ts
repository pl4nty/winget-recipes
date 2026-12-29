export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.urbackup.org/download.html',
		regex: /(?<version>\d+(?:\.\d+)+)\/UrBackup%20Server%(?<build>[\d._]+)\.exe/i,
	},
	urls: [
		'https://hndl.urbackup.org/Server/{version}/UrBackup%20Server%{captures.build}.exe',
		'https://hndl.urbackup.org/Server/{version}/UrBackup%20Server%{captures.build}(x64).msi',
	],
});
