export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://openrainbow.com/downloads/latest_desktop-x64.yml',
		regex: /Rainbow_Installer_User_Electron_v(\d+(?:\.\d+)+)-x64\.exe/i,
	},
	urls: [
		'https://openrainbow.com/downloads/Rainbow_Installer_User_Electron_v{version}.exe',
		'https://openrainbow.com/downloads/Rainbow_Installer_Machine_Electron_v{version}.exe',
		'https://openrainbow.com/downloads/Rainbow_Installer_User_Electron_v{version}-x64.exe',
		'https://openrainbow.com/downloads/Rainbow_Installer_Machine_Electron_v{version}-x64.exe',
		'https://openrainbow.com/downloads/Rainbow_Installer_Machine_Offline_v{version}.msi',
		'https://openrainbow.com/downloads/Rainbow_Installer_Machine_Offline_v{version}-x64.msi',
	],
});
