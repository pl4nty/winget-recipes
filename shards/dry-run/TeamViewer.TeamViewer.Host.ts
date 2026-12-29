export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.teamviewer.com/en/download/windows/',
		regex: /\\"value\\":\\"(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.teamviewer.com/download/version_15x/update/Update_msi_Host_{version}.zip',
		'https://download.teamviewer.com/download/version_15x/TeamViewer_Host_Setup.exe',
		'https://download.teamviewer.com/download/version_15x/update/Update_msi_Host_{version}_x64.zip',
		'https://download.teamviewer.com/download/version_15x/TeamViewer_Host_Setup_x64.exe',
	],
});
