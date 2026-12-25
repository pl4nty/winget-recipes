export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://mozbackup.jasnapaka.com/download.php',
		regex: /files\/(\d+(?:\.\d+)+)\/MozBackup-\d+(?:\.\d+)+-EN\.exe/i,
	},
	urls: ['https://mozbackup.jasnapaka.com/files/{version}/MozBackup-{version}-EN.exe'],
});
