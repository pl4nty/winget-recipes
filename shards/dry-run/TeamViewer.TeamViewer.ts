export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.teamviewer.com/de/download/windows/',
		regex: /\\"value\\":\\"(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.teamviewer.com/download/version_15x/update/Update_msi_{version}.zip',
		'https://download.teamviewer.com/download/version_15x/TeamViewer_Setup_{version}.exe',
		'https://download.teamviewer.com/download/version_15x/update/Update_msi_{version}_x64.zip',
		'https://download.teamviewer.com/download/version_15x/TeamViewer_Setup_x64_{version}.exe',
		'https://download.teamviewer.com/download/version_15x/update/Update_msi_{version}_arm64.zip',
	],
});
