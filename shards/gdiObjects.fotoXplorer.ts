export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.gdiobjects.com/downloads.php',
		regex:
			/fotoXplorer for Windows<\/a><\/h3>[\s\S]*?Latest Version:&nbsp;<strong>(\d+(?:\.\d+)+)<\/strong>/i,
	},
	urls: ['https://www.gdiobjects.com/files/fxpinstall.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.gdiobjects.com/products/fotoxplorer/index.php',
	},
});
