export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softwareok.com/?seite=Freeware/Film.Strip.Explorer/Autoupdate',
		regex: /\s*version:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.softwareok.com/Download/Film.Strip.Explorer_Installer.zip',
		'https://www.softwareok.com/Download/Film.Strip.Explorer_Installer_x64.zip',
	],
});
