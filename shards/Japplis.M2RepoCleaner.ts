export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.antcommander.com/m2-repo-cleaner/version.txt',
		regex: /(?<version>\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.antcommander.com/m2-repo-cleaner/versions/M2RepoCleaner-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.antcommander.com/m2-repo-cleaner/changes.txt',
	},
});
