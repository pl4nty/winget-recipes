export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://updatecheck.paessler.com/desk-stable.json',
		path: 'version',
	},
	urls: [
		'https://downloads.paessler.com/prtg_desktop/{version}/64bit/prtg-desktop-offline-{version}-64bit.exe',
		'https://downloads.paessler.com/prtg_desktop/{version}/64bit/PRTG_Desktop_Full_Installer.msi',
	],
});
