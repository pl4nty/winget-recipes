export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softsea.com/software/ID3-Tag-Editor.html',
		regex: /<li>Version: (\d+(?:\.\d+)+)<\/li>/i,
	},
	urls: ['https://file1.softsea.com/get.php?file=id3tageditor_setup.exe'],
});
