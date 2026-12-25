export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.antcommander.com/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.antcommander.com/versions/AntCommanderPro-{version}.exe',
		'https://www.antcommander.com/versions/AntCommanderPro-{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.antcommander.com/changes.txt',
	},
});
