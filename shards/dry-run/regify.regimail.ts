export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://free.regify.com/downloads.php',
		regex: /regify_client-(?<version>\d+(?:\.\d+)+)-(?<build>\d+)\.exe/i,
	},
	urls: ['https://www.regify.com/DOWNLOAD/windows/regify_client-{version}-{captures.build}.exe'],
});
