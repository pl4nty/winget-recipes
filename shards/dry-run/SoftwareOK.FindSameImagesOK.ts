export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softwareok.com/?seite=Freeware/Find.Same.Images.OK/Autoupdate',
		regex: /\s*version:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.softwareok.com/Download/Find.Same.Images.OK_Installer.zip',
		'https://www.softwareok.com/Download/Find.Same.Images.OK_Installer_x64.zip',
	],
});
