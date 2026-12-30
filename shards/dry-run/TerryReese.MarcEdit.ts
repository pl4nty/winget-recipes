export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://marcedit.reeset.net/software/update75.txt',
		regex: /^\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://marcedit.reeset.net/software/marcedit75/MarcEdit_7_8_User_Install.exe',
		'https://marcedit.reeset.net/software/marcedit75/MarcEdit_7_8_org_installer.msi',
	],
});
