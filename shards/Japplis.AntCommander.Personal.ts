export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.antcommander.com/personal/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.antcommander.com/personal/versions/AntCommander-{version}.exe',
		'https://www.antcommander.com/personal/versions/AntCommander-{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.antcommander.com/personal/changes.txt',
	},
});
