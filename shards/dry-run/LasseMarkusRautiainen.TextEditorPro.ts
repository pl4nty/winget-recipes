export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://texteditor.pro/index.php?page=history',
		regex: /"\s*id="v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.texteditor.pro/downloads/TextEditorPro32.exe',
		'https://www.texteditor.pro/downloads/TextEditorPro64.exe',
		'https://www.texteditor.pro/downloads/TextEditorPro32.msi',
		'https://www.texteditor.pro/downloads/TextEditorPro64.msi',
	],
});
