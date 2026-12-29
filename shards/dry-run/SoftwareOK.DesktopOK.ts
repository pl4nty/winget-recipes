export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softwareok.com/?seite=Freeware/DesktopOK/Autoupdate',
		regex: /\s*version:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.softwareok.com/Download/DesktopOK_Installer.zip',
		'https://www.softwareok.com/Download/DesktopOK_Installer_x64.zip',
	],
});
