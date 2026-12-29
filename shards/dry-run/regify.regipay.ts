export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://free.regify.com/downloads.php',
		regex: /regipay-(\d+\.\d+\.\d+-\d+)\.x86\.exe/i,
	},
	urls: ['https://www.regify.com/DOWNLOAD/windows/regipay-{version}.x86.exe'],
});
