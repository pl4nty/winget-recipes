export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softwareok.com/?seite=Freeware/Q-Dir/Autoupdate',
		regex: /\s*version:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.softwareok.com/Download/Q-Dir_Installer.zip',
		'https://www.softwareok.com/Download/Q-Dir_Installer_x64.zip',
	],
});
