export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.filevoyager.com/download/',
		regex: /FileVoyager_x64_Setup_(?<version>\d+(?:\.\d+)+)_Lite\.exe/i,
	},
	urls: [
		'https://www.filevoyager.com/wp-content/uploads/FileVoyager_x64_Setup_{version}_Lite.exe',
		'https://www.filevoyager.com/wp-content/uploads/FileVoyager_x86_Setup_{version}_Lite.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.filevoyager.com/doc/changelog/',
	},
});
