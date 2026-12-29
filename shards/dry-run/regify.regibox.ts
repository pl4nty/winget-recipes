export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://free.regify.com/downloads.php',
		regex: /regibox-(?<version>\d+(?:\.\d+)+)-(?<build>\d+)\.exe/i,
	},
	urls: ['https://www.regify.com/DOWNLOAD/windows/regibox-{version}-{captures.build}.exe'],
});
