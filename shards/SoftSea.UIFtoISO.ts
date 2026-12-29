export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softsea.com/software/UIF-to-ISO.html',
		regex: /<li>Version: (\d+(?:\.\d+)+)<\/li>/i,
	},
	urls: ['https://file1.softsea.com/get.php?file=uiftoiso_setup.exe'],
});
