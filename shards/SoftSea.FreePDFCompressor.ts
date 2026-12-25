export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softsea.com/software/Free-PDF-Compressor.html',
		regex: /<li>Version: (\d+(?:[.-]\d+)*)<\/li>/i,
	},
	urls: ['https://file1.softsea.com/get.php?file=freepdfcompressor_setup.exe'],
});
