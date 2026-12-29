export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softsea.com/software/Mobi-File-Reader.html',
		regex: /<li>Version: (\d+(?:[.-]\d+)*)<\/li>/i,
	},
	urls: ['https://file1.softsea.com/get.php?file=mobifilereader_setup.exe'],
});
