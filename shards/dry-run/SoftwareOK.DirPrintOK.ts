export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softwareok.com/?seite=Freeware/DirPrintOK/Autoupdate',
		regex: /\s*version:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.softwareok.com/Download/DirPrintOK_Installer.zip',
		'https://www.softwareok.com/Download/DirPrintOK_Installer_x64.zip',
	],
});
