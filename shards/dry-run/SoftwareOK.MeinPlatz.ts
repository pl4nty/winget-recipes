export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softwareok.com/?seite=Freeware/MeinPlatz/Autoupdate',
		regex: /\s*version:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.softwareok.com/Download/MeinPlatz_Installer.zip',
		'https://www.softwareok.com/Download/MeinPlatz_Installer_x64.zip',
	],
});
