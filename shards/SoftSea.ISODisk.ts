export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softsea.com/software/ISODisk.html',
		regex: /<li>Version: (\d+(?:\.\d+)+)<\/li>/i,
	},
	urls: ['https://file1.softsea.com/get.php?file=isodisk_setup.exe'],
});
