export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.scootersoftware.com/download/v4',
		regex: /\/files\/BCompare-(4(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://www.scootersoftware.com/files/BCompare-{version}.exe',
		'https://www.scootersoftware.com/files/BCompare-de-{version}.exe',
		'https://www.scootersoftware.com/files/BCompare-fr-{version}.exe',
		'https://www.scootersoftware.com/files/BCompare-jp-{version}.exe',
		'https://www.scootersoftware.com/files/BCompare-zh-{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.scootersoftware.com/download/v4changelog',
	},
});
