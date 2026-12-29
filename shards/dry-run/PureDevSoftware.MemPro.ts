export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.puredevsoftware.com/update.php',
		regex: /php_output:(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.puredevsoftware.com/download.php?file=MemPro_x64_setup.exe&type=exe'],
});
